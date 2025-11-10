const express = require("express")
const authMiddleware = require("../middleware/auth")
const Location = require("../models/Location")
const LocationAlert = require("../models/LocationAlert")
const DiseaseData = require("../models/DiseaseData")
const {
  analyzeLocationOutbreaks,
  getNearbyLocationsWithAlerts,
  getAllSeriousAnomalies,
} = require("../services/locationService")

const router = express.Router()

router.get("/", authMiddleware, async (req, res) => {
  try {
    const locations = await Location.find({ isActive: true })
    res.json({
      status: "success",
      data: locations,
    })
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch locations", details: err.message })
  }
})

router.get("/alerts/serious", authMiddleware, async (req, res) => {
  try {
    const seriousAlerts = await getAllSeriousAnomalies()

    // Group by location and disease
    const groupedAlerts = {}
    seriousAlerts.forEach((alert) => {
      if (!groupedAlerts[alert.locationName]) {
        groupedAlerts[alert.locationName] = []
      }
      groupedAlerts[alert.locationName].push({
        diseaseName: alert.diseaseName,
        severity: alert.anomalySeverity,
        cases: alert.totalCasesInLocation,
        anomalyScore: alert.anomalyScore,
        detectionDate: alert.detectionDate,
        message: alert.alertMessage,
        lat: alert.latitude,
        lon: alert.longitude,
      })
    })

    res.json({
      status: "success",
      seriousAnomalies: groupedAlerts,
      totalAlerts: seriousAlerts.length,
    })
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch serious alerts", details: err.message })
  }
})

router.get("/nearby", authMiddleware, async (req, res) => {
  try {
    const { latitude, longitude, radius = 50 } = req.query

    if (!latitude || !longitude) {
      return res.status(400).json({ error: "Latitude and longitude are required" })
    }

    const nearbyWithAlerts = await getNearbyLocationsWithAlerts(
      Number.parseFloat(latitude),
      Number.parseFloat(longitude),
      Number.parseFloat(radius),
    )

    res.json({
      status: "success",
      data: nearbyWithAlerts,
      count: nearbyWithAlerts.length,
    })
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch nearby locations", details: err.message })
  }
})

router.get("/analyze/:locationId", authMiddleware, async (req, res) => {
  try {
    const location = await Location.findById(req.params.locationId)

    if (!location) {
      return res.status(404).json({ error: "Location not found" })
    }

    const alerts = await analyzeLocationOutbreaks(location, 60)

    // Get disease trend data for the location
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    const locationTrendData = await DiseaseData.find({
      latitude: location.latitude,
      longitude: location.longitude,
      date: { $gte: thirtyDaysAgo },
    }).sort({ date: 1 })

    const diseaseTrends = {}
    const diseases = ["Cholera", "Typhoid", "Dysentery", "Hepatitis A", "Giardiasis", "Cryptosporidiosis"]

    diseases.forEach((disease) => {
      const diseaseRecords = locationTrendData.filter((d) => d.diseaseName === disease)
      diseaseTrends[disease] = {
        totalCases: diseaseRecords.reduce((sum, d) => sum + d.totalCases, 0),
        newCases: diseaseRecords.reduce((sum, d) => sum + d.newCases, 0),
        trendData: diseaseRecords.map((d) => ({
          date: d.date,
          cases: d.totalCases,
          isSpike: d.isSpike,
          anomalyScore: d.anomalyScore,
        })),
      }
    })

    res.json({
      status: "success",
      location: location,
      alerts: alerts,
      diseaseTrends: diseaseTrends,
    })
  } catch (err) {
    res.status(500).json({ error: "Location analysis failed", details: err.message })
  }
})

router.get("/alerts/recent", authMiddleware, async (req, res) => {
  try {
    const limit = Number.parseInt(req.query.limit) || 20
    const severity = req.query.severity // Optional filter: "Serious", "Critical"

    const query = {
      isActive: true,
      detectionDate: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    }

    if (severity) {
      query.anomalySeverity = severity
    }

    const recentAlerts = await LocationAlert.find(query).sort({ detectionDate: -1 }).limit(limit)

    // Group by disease for better visualization
    const alertsByDisease = {}
    recentAlerts.forEach((alert) => {
      if (!alertsByDisease[alert.diseaseName]) {
        alertsByDisease[alert.diseaseName] = []
      }
      alertsByDisease[alert.diseaseName].push({
        location: alert.locationName,
        severity: alert.anomalySeverity,
        cases: alert.totalCasesInLocation,
        score: alert.anomalyScore,
        date: alert.detectionDate,
        message: alert.alertMessage,
      })
    })

    res.json({
      status: "success",
      recentAlerts: alertsByDisease,
      totalCount: recentAlerts.length,
    })
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch recent alerts", details: err.message })
  }
})

module.exports = router
