const express = require("express")
const DiseaseData = require("../models/DiseaseData")
const OutbreakAlert = require("../models/OutbreakAlert")
const LocationAlert = require("../models/LocationAlert")
const Location = require("../models/Location")

const router = express.Router()

router.get("/data", async (req, res) => {
  try {
    const lastNDays = 30
    const nDaysAgo = new Date(Date.now() - lastNDays * 24 * 60 * 60 * 1000)

    // Fetch all disease data for demo
    const allDiseaseData = await DiseaseData.find({
      date: { $gte: nDaysAgo },
    }).sort({ date: 1 })

    // Organize by disease with RGB color coding
    const diseases = [
      { name: "Cholera", rgb: "rgb(255, 99, 132)" },
      { name: "Typhoid", rgb: "rgb(54, 162, 235)" },
      { name: "Dysentery", rgb: "rgb(255, 206, 86)" },
      { name: "Hepatitis A", rgb: "rgb(75, 192, 192)" },
      { name: "Giardiasis", rgb: "rgb(153, 102, 255)" },
      { name: "Cryptosporidiosis", rgb: "rgb(255, 159, 64)" },
    ]

    const demoData = {}

    diseases.forEach((disease) => {
      const diseaseRecords = allDiseaseData.filter((d) => d.diseaseName === disease.name)

      demoData[disease.name] = {
        color: disease.rgb,
        data: diseaseRecords.map((record) => ({
          date: record.date,
          totalCases: record.totalCases,
          newCases: record.newCases,
          anomalyScore: record.anomalyScore,
          isSpike: record.isSpike,
          probability: record.probability,
          spikeTrendLine: record.isSpike ? 1 : 0,
          probabilityTrendLine: record.probability,
        })),
      }
    })

    const locationAlerts = await LocationAlert.find({
      detectionDate: { $gte: nDaysAgo },
      isActive: true,
    }).sort({ detectionDate: -1 })

    const locations = await Location.find({ isActive: true })

    res.json({
      status: "success",
      demoData,
      locationAlerts: locationAlerts.map((alert) => ({
        disease: alert.diseaseName,
        location: alert.locationName,
        severity: alert.anomalySeverity,
        cases: alert.totalCasesInLocation,
        lat: alert.latitude,
        lon: alert.longitude,
        message: alert.alertMessage,
      })),
      locations: locations.map((loc) => ({
        name: loc.locationName,
        lat: loc.latitude,
        lon: loc.longitude,
        region: loc.region,
        riskLevel: loc.riskLevel,
      })),
      timeRange: { from: nDaysAgo, to: new Date() },
    })
  } catch (err) {
    res.status(500).json({ error: "Demo data fetch failed", details: err.message })
  }
})

module.exports = router
