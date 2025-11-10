const express = require("express")
const multer = require("multer")
const fs = require("fs")
const path = require("path")
const authMiddleware = require("../middleware/auth")
const DiseaseData = require("../models/DiseaseData")
const OutbreakAlert = require("../models/OutbreakAlert")
const CSVUpload = require("../models/CSVUpload")
const { parseCSVFile, filterValidRecords } = require("../utils/csvParser")
const { detectOutbreak } = require("../utils/outbreakDetection")

const router = express.Router()

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, "../uploads")
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

// Configure multer for file uploads
const upload = multer({
  dest: uploadsDir,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "text/csv" || file.originalname.endsWith(".csv")) {
      cb(null, true)
    } else {
      cb(new Error("Only CSV files are allowed"))
    }
  },
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
})

// Analyze CSV file endpoint
router.post("/analyze-csv", authMiddleware, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" })
    }

    const filePath = req.file.path
    const userId = req.user.id

    // Create upload record
    const uploadRecord = await CSVUpload.create({
      userId,
      fileName: req.file.originalname,
      status: "processing",
    })

    try {
      // Parse CSV file
      const rawRecords = await parseCSVFile(filePath)
      const validRecords = filterValidRecords(rawRecords)

      if (validRecords.length === 0) {
        fs.unlinkSync(filePath)
        await CSVUpload.updateOne(
          { _id: uploadRecord._id },
          {
            status: "failed",
            errorMessage: "No valid records found in CSV",
          },
        )
        return res.status(400).json({ error: "No valid records found in CSV" })
      }

      const diseases = new Set()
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
        const outbreak = detectOutbreak(timeSeries, record.diseaseName)

        if (outbreak.isOutbreak) {
          anomaliesFound++
        }

        const processedRecord = {
          ...record,
          isSpike: outbreak.isOutbreak,
          anomalyScore: outbreak.anomalyScore,
          probability: outbreak.probability,
          createdAt: new Date(),
        }

        processedRecords.push(processedRecord)
        diseases.add(record.diseaseName)

        // Create outbreak alert if detected
        if (outbreak.isOutbreak) {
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
              severity: outbreak.severity || "Medium",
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
      await CSVUpload.updateOne(
        { _id: uploadRecord._id },
        {
          recordsProcessed: validRecords.length,
          anomaliesFound,
          diseasesDetected: Array.from(diseases),
          status: "completed",
          analysisResults: {
            totalRecords: validRecords.length,
            recordsByDisease: Array.from(diseases).map((disease) => ({
              disease,
              count: validRecords.filter((r) => r.diseaseName === disease).length,
            })),
          },
        },
      )

      // Clean up uploaded file
      fs.unlinkSync(filePath)

      res.json({
        status: "success",
        message: "CSV analysis completed successfully",
        recordsProcessed: validRecords.length,
        anomaliesFound,
        diseasesDetected: Array.from(diseases),
        data: {
          totalRecords: validRecords.length,
          recordsByDisease: Array.from(diseases).map((disease) => ({
            disease,
            count: validRecords.filter((r) => r.diseaseName === disease).length,
          })),
        },
      })
    } catch (error) {
      // Clean up on error
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath)
      }

      await CSVUpload.updateOne(
        { _id: uploadRecord._id },
        {
          status: "failed",
          errorMessage: error.message,
        },
      )

      throw error
    }
  } catch (error) {
    console.error("CSV Upload Error:", error)
    res.status(500).json({
      error: "CSV analysis failed",
      details: error.message,
    })
  }
})

// Get upload history
router.get("/history", authMiddleware, async (req, res) => {
  try {
    const uploads = await CSVUpload.find({ userId: req.user.id }).sort({ uploadDate: -1 }).limit(20)

    res.json({
      status: "success",
      data: uploads,
    })
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch upload history",
      details: error.message,
    })
  }
})

// Get specific upload results
router.get("/results/:uploadId", authMiddleware, async (req, res) => {
  try {
    const upload = await CSVUpload.findOne({
      _id: req.params.uploadId,
      userId: req.user.id,
    })

    if (!upload) {
      return res.status(404).json({ error: "Upload not found" })
    }

    res.json({
      status: "success",
      data: upload,
    })
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch upload results",
      details: error.message,
    })
  }
})

module.exports = router
