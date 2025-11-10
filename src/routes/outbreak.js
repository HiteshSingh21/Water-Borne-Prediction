const express = require("express")
const authMiddleware = require("../middleware/auth")
const DiseaseData = require("../models/DiseaseData")
const OutbreakAlert = require("../models/OutbreakAlert")
const LocationAlert = require("../models/LocationAlert")

const router = express.Router()

router.get("/trends", authMiddleware, async (req, res) => {
  try {
    const lastNDays = 60
    const nDaysAgo = new Date(Date.now() - lastNDays * 24 * 60 * 60 * 1000)

    const allData = await DiseaseData.find({
      date: { $gte: nDaysAgo },
    }).sort({ date: 1 })

    const diseases = [
      { name: "Cholera", rgb: "rgb(255, 99, 132)" },
      { name: "Typhoid", rgb: "rgb(54, 162, 235)" },
      { name: "Dysentery", rgb: "rgb(255, 206, 86)" },
      { name: "Hepatitis A", rgb: "rgb(75, 192, 192)" },
      { name: "Giardiasis", rgb: "rgb(153, 102, 255)" },
      { name: "Cryptosporidiosis", rgb: "rgb(255, 159, 64)" },
    ]

    // Build trend lines for all diseases with spike detection
    const trendData = []
    const dateSet = new Set()

    allData.forEach((record) => dateSet.add(record.date.toISOString().split("T")[0]))
    const sortedDates = Array.from(dateSet).sort()

    sortedDates.forEach((dateStr) => {
      const dataPoint = { date: dateStr }

      diseases.forEach((disease) => {
        const matchingRecords = allData.filter(
          (d) => d.diseaseName === disease.name && d.date.toISOString().split("T")[0] === dateStr,
        )

        if (matchingRecords.length > 0) {
          const totalCases = matchingRecords.reduce((sum, r) => sum + r.totalCases, 0)
          const hasSpike = matchingRecords.some((r) => r.isSpike)
          const avgAnomalyScore = matchingRecords.reduce((sum, r) => sum + r.anomalyScore, 0) / matchingRecords.length

          dataPoint[`${disease.name}_cases`] = totalCases
          dataPoint[`${disease.name}_spike`] = hasSpike
          dataPoint[`${disease.name}_color`] = disease.rgb
          dataPoint[`${disease.name}_anomalyScore`] = avgAnomalyScore
        }
      })

      trendData.push(dataPoint)
    })

    // Get outbreak events
    const outbreakEvents = await OutbreakAlert.find({
      detectionDate: { $gte: nDaysAgo },
    })

    const locationOutbreakAlerts = await LocationAlert.find({
      detectionDate: { $gte: nDaysAgo },
      isActive: true,
    }).sort({ detectionDate: -1 })

    // Calculate total cases per disease across all locations
    const totalCasesPerDisease = {}
    diseases.forEach((disease) => {
      const records = allData.filter((d) => d.diseaseName === disease.name)
      totalCasesPerDisease[disease.name] = records.reduce((sum, d) => sum + d.totalCases, 0)
    })

    res.json({
      status: "success",
      outbreakTrendGraph: {
        trendLines: trendData,
        diseases: diseases,
        totalCasesPerDisease: totalCasesPerDisease,
        outbreakSpikes: outbreakEvents,
        locationOutbreakAlerts: locationOutbreakAlerts.map((alert) => ({
          disease: alert.diseaseName,
          location: alert.locationName,
          severity: alert.anomalySeverity,
          cases: alert.totalCasesInLocation,
          lat: alert.latitude,
          lon: alert.longitude,
          anomalyScore: alert.anomalyScore,
          date: alert.detectionDate,
          transition: "smooth", // For animation/visualization transitions
        })),
        period: { from: nDaysAgo, to: new Date() },
      },
    })
  } catch (err) {
    res.status(500).json({ error: "Outbreak trends fetch failed", details: err.message })
  }
})

module.exports = router
