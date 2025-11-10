import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import multer from 'multer'
import fs from 'fs'
import path from 'path'
import { connectToDatabase } from '@/src/lib/mongodb'
import DiseaseData from '@/src/models/DiseaseData'
import OutbreakAlert from '@/src/models/OutbreakAlert'
import CSVUpload from '@/src/models/CSVUpload'
import { parseCSVFile, filterValidRecords } from '@/src/utils/csvParser.js'
import { detectOutbreak } from '@/src/utils/outbreakDetection.js'

// Configure multer for file uploads
const upload = multer({
  dest: path.join(process.cwd(), 'uploads'),
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
      cb(null, true)
    } else {
      cb(new Error('Only CSV files are allowed'))
    }
  },
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
})

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(process.cwd(), 'uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

// Auth middleware for API routes
async function authenticate(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.split(' ')[1]
    if (!token) {
      return null
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string }
    return { id: decoded.id }
  } catch (err) {
    return null
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase()

    // Authenticate user
    const user = await authenticate(request)
    if (!user) {
      return NextResponse.json({ error: 'No token provided' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    // Save file temporarily
    const buffer = Buffer.from(await file.arrayBuffer())
    const filePath = path.join(uploadsDir, `temp-${Date.now()}.csv`)
    fs.writeFileSync(filePath, buffer)

    let uploadRecord: any = null

    try {
      // Create upload record
      uploadRecord = await CSVUpload.create({
        userId: user.id,
        fileName: file.name,
        status: 'processing',
      })

      // Parse CSV file
      const rawRecords = await parseCSVFile(filePath)
      const validRecords = filterValidRecords(rawRecords)

      if (validRecords.length === 0) {
        fs.unlinkSync(filePath)
        await CSVUpload.findByIdAndUpdate(uploadRecord._id, {
          status: 'failed',
          errorMessage: 'No valid records found in CSV',
        })
        return NextResponse.json({ error: 'No valid records found in CSV' }, { status: 400 })
      }

      const diseases = new Set<string>()
      let anomaliesFound = 0
      const processedRecords = []

      // Process records through ML model
      for (const record of validRecords) {
        // Get historical data for anomaly detection
        const historicalData = await DiseaseData.find({
          diseaseName: record.diseaseName,
          date: { $lt: record.date },
        })
          .sort({ date: -1 })
          .limit(30)

        // Prepare data for anomaly detection
        const timeSeries = [...historicalData.map((d) => d.totalCases).reverse(), record.totalCases]

        // Detect outbreak using Z-score analysis
        const isOutbreak = detectOutbreak(timeSeries, record.diseaseName)

        if (isOutbreak) {
          anomaliesFound++
        }

        const processedRecord = {
          ...record,
          isSpike: isOutbreak,
          anomalyScore: 0, // Simplified for now
          probability: 0, // Simplified for now
          createdAt: new Date(),
        }

        processedRecords.push(processedRecord)
        diseases.add(record.diseaseName)

        // Create outbreak alert if detected
        if (isOutbreak) {
          const existingAlert = await OutbreakAlert.findOne({
            diseaseName: record.diseaseName,
            detectionDate: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
          })

          if (!existingAlert) {
            await OutbreakAlert.create({
              diseaseName: record.diseaseName,
              location: record.region,
              totalCases: record.totalCases,
              detectionDate: new Date(),
              severity: 'Medium',
              isActive: true,
            })
          }
        }
      }

      // Bulk insert processed records
      if (processedRecords.length > 0) {
        await DiseaseData.insertMany(processedRecords)
      }

      // Update upload record with results
      await CSVUpload.findByIdAndUpdate(uploadRecord._id, {
        recordsProcessed: validRecords.length,
        anomaliesFound,
        diseasesDetected: Array.from(diseases),
        status: 'completed',
        analysisResults: {
          totalRecords: validRecords.length,
          recordsByDisease: Array.from(diseases).map((disease) => ({
            disease,
            count: validRecords.filter((r: any) => r.diseaseName === disease).length,
          })),
        },
      })

      // Clean up uploaded file
      fs.unlinkSync(filePath)

      return NextResponse.json({
        status: 'success',
        message: 'CSV analysis completed successfully',
        recordsProcessed: validRecords.length,
        anomaliesFound,
        diseasesDetected: Array.from(diseases),
        data: {
          totalRecords: validRecords.length,
          recordsByDisease: Array.from(diseases).map((disease) => ({
            disease,
            count: validRecords.filter((r: any) => r.diseaseName === disease).length,
          })),
        },
      })
    } catch (error) {
      // Clean up on error
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath)
      }

      if (uploadRecord) {
        await CSVUpload.findByIdAndUpdate(uploadRecord._id, {
          status: 'failed',
          errorMessage: (error as Error).message,
        })
      }

      throw error
    }
  } catch (error) {
    console.error('CSV Upload Error:', error)
    return NextResponse.json({
      error: 'CSV analysis failed',
      details: (error as Error).message,
    }, { status: 500 })
  }
}