const express = require("express")
const authMiddleware = require("../middleware/auth")
const DiseaseData = require("../models/DiseaseData")
const OutbreakAlert = require("../models/OutbreakAlert")
const LocationAlert = require("../models/LocationAlert")

const router = express.Router()

router.get("/", authMiddleware, async (req, res) => {
  try {
    // Get last 30 days of data for all diseases
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)

    const allDiseaseData = await DiseaseData.find({
      date: { $gte: thirtyDaysAgo },
    }).sort({ date: -1 })

    // Get active outbreak alerts
    const activeOutbreaks = await OutbreakAlert.find({ isActive: true })

    const seriousLocationAlerts = await LocationAlert.find({
      isActive: true,
      anomalySeverity: { $in: ["Serious", "Critical"] },
      detectionDate: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    })
      .sort({ detectionDate: -1 })
      .limit(10)

    // Organize data by disease
    const diseaseStats = {}
    const diseases = ["Cholera", "Typhoid", "Dysentery", "Hepatitis A", "Giardiasis", "Cryptosporidiosis"]

    diseases.forEach((disease) => {
      const diseaseRecords = allDiseaseData.filter((d) => d.diseaseName === disease)
      const sortedRecords = diseaseRecords.sort((a, b) => new Date(a.date) - new Date(b.date))

      diseaseStats[disease] = {
        totalCases: diseaseRecords.reduce((sum, d) => sum + d.totalCases, 0),
        newCases: diseaseRecords.reduce((sum, d) => sum + d.newCases, 0),
        averageAnomalyScore: diseaseRecords.reduce((sum, d) => sum + d.anomalyScore, 0) / diseaseRecords.length || 0,
        hasOutbreak: diseaseRecords.some((d) => d.isSpike),
        trendLines: sortedRecords.map((d) => ({
          date: d.date,
          totalCases: d.totalCases,
          isSpike: d.isSpike,
          probability: d.probability,
          anomalyScore: d.anomalyScore,
        })),
        records: diseaseRecords,
      }
    })

    res.json({
      status: "success",
      data: {
        diseaseStats,
        activeOutbreaks,
        locationAlerts: seriousLocationAlerts.map((alert) => ({
          disease: alert.diseaseName,
          location: alert.locationName,
          severity: alert.anomalySeverity,
          cases: alert.totalCasesInLocation,
          message: alert.alertMessage,
          detectedAt: alert.detectionDate,
        })),
        timeRange: { from: thirtyDaysAgo, to: new Date() },
      },
    })
  } catch (err) {
    res.status(500).json({ error: "Dashboard data fetch failed", details: err.message })
  }
})

module.exports = router
