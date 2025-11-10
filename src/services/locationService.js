const DiseaseData = require("../models/DiseaseData")
const Location = require("../models/Location")
const LocationAlert = require("../models/LocationAlert")
const { detectOutbreak, calculateAnomalyScore } = require("../utils/outbreakDetection")

const analyzeLocationOutbreaks = async (location, dateRange = 30) => {
  try {
    const startDate = new Date(Date.now() - dateRange * 24 * 60 * 60 * 1000)

    const locationData = await DiseaseData.find({
      latitude: location.latitude,
      longitude: location.longitude,
      date: { $gte: startDate },
    }).sort({ date: 1 })

    const diseases = ["Cholera", "Typhoid", "Dysentery", "Hepatitis A", "Giardiasis", "Cryptosporidiosis"]
    const alerts = []

    for (const disease of diseases) {
      const diseaseRecords = locationData.filter((d) => d.diseaseName === disease)

      if (diseaseRecords.length === 0) continue

      const anomalyScore = calculateAnomalyScore(diseaseRecords)
      const hasOutbreak = detectOutbreak(diseaseRecords, 1.5) // Lower threshold for location-specific

      let severity = "Minor"
      if (anomalyScore > 0.5) severity = "Moderate"
      if (anomalyScore > 1.0) severity = "Serious"
      if (anomalyScore > 2.0) severity = "Critical"

      // Only create alert if serious or critical
      if (severity === "Serious" || severity === "Critical" || hasOutbreak) {
        const totalCases = diseaseRecords.reduce((sum, d) => sum + d.totalCases, 0)

        const alertData = {
          locationId: location._id,
          locationName: location.locationName,
          diseaseName: disease,
          anomalySeverity: severity,
          totalCasesInLocation: totalCases,
          anomalyScore: anomalyScore,
          latitude: location.latitude,
          longitude: location.longitude,
          alertMessage: `${severity} anomaly detected for ${disease} in ${location.locationName}. Total cases: ${totalCases}`,
        }

        // Check if alert already exists for this period
        const existingAlert = await LocationAlert.findOne({
          locationId: location._id,
          diseaseName: disease,
          detectionDate: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
        })

        if (!existingAlert) {
          const newAlert = await LocationAlert.create(alertData)
          alerts.push(newAlert)
        }
      }
    }

    return alerts
  } catch (err) {
    console.error("Location analysis error:", err)
    throw err
  }
}

const getNearbyLocationsWithAlerts = async (latitude, longitude, radiusKm = 50) => {
  try {
    const locations = await Location.find({ isActive: true })

    // Calculate distance using Haversine formula
    const nearby = locations.filter((loc) => {
      const distance = calculateDistance(latitude, longitude, loc.latitude, loc.longitude)
      return distance <= radiusKm
    })

    const locationsWithAlerts = await Promise.all(
      nearby.map(async (loc) => {
        const recentAlerts = await LocationAlert.find({
          locationId: loc._id,
          isActive: true,
          detectionDate: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
        }).sort({ detectionDate: -1 })

        return {
          location: loc,
          recentAlerts: recentAlerts,
          alertCount: recentAlerts.length,
        }
      }),
    )

    return locationsWithAlerts.filter((la) => la.alertCount > 0)
  } catch (err) {
    console.error("Nearby locations error:", err)
    throw err
  }
}

// Helper function to calculate distance between two coordinates
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371 // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c
  return distance
}

const getAllSeriousAnomalies = async () => {
  try {
    const seriousAlerts = await LocationAlert.find({
      isActive: true,
      anomalySeverity: { $in: ["Serious", "Critical"] },
      detectionDate: { $gte: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) },
    })
      .sort({ detectionDate: -1 })
      .limit(50)

    return seriousAlerts
  } catch (err) {
    console.error("Get serious anomalies error:", err)
    throw err
  }
}

module.exports = {
  analyzeLocationOutbreaks,
  getNearbyLocationsWithAlerts,
  getAllSeriousAnomalies,
  calculateDistance,
}
