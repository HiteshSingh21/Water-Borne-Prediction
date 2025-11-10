const express = require("express")
const authMiddleware = require("../middleware/auth")
const DiseaseData = require("../models/DiseaseData")
const OutbreakAlert = require("../models/OutbreakAlert")
const LocationAlert = require("../models/LocationAlert")

const router = express.Router()

router.get("/", authMiddleware, async (req, res) => {
  try {
    const { startDate, endDate } = req.query

    const query = {}
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      }
    }

    // Get all disease data
    const allData = await DiseaseData.find(query).sort({ date: -1 })

    // Get all outbreak alerts for the report period
    const outbreaks = await OutbreakAlert.find({
      detectionDate: query.date || { $exists: true },
    }).sort({ detectionDate: -1 })

    const diseases = ["Cholera", "Typhoid", "Dysentery", "Hepatitis A", "Giardiasis", "Cryptosporidiosis"]
    const reportData = {}

    diseases.forEach((disease) => {
      const diseaseRecords = allData
        .filter((d) => d.diseaseName === disease)
        .sort((a, b) => new Date(a.date) - new Date(b.date))

      const diseaseTrendData = diseaseRecords.map((record) => ({
        date: record.date,
        totalCases: record.totalCases,
        newCases: record.newCases,
        anomalyScore: record.anomalyScore,
        isSpike: record.isSpike,
        probability: record.probability,
      }))

      // Calculate if there's an anomaly
      const hasAnomaly = diseaseRecords.some((d) => d.isSpike === true)

      reportData[disease] = {
        diseaseName: disease,
        totalCases: diseaseRecords.reduce((sum, d) => sum + d.totalCases, 0),
        averageCasesPerDay:
          diseaseRecords.length > 0
            ? diseaseRecords.reduce((sum, d) => sum + d.newCases, 0) / diseaseRecords.length
            : 0,
        maxCasesRecorded: Math.max(...diseaseRecords.map((d) => d.totalCases), 0),
        hasOutbreak: hasAnomaly,
        diseaseTrendData: diseaseTrendData,
        outbreakAlerts: outbreaks.filter((o) => o.diseaseName === disease),
      }
    })

    const locationAlerts = await LocationAlert.find({
      detectionDate: query.date || { $exists: true },
    }).sort({ detectionDate: -1 })

    res.json({
      status: "success",
      reports: reportData,
      allOutbreaks: outbreaks,
      locationOutbreakAlerts: locationAlerts,
      period: { startDate, endDate },
    })
  } catch (err) {
    res.status(500).json({ error: "Report generation failed", details: err.message })
  }
})

module.exports = router
