const mongoose = require("mongoose")
require("dotenv").config()

const DiseaseData = require("../src/models/DiseaseData")
const OutbreakAlert = require("../src/models/OutbreakAlert")
const Location = require("../src/models/Location")
const LocationAlert = require("../src/models/LocationAlert")
const { detectOutbreak, calculateAnomalyScore } = require("../src/utils/outbreakDetection")

const diseases = ["Cholera", "Typhoid", "Dysentery", "Hepatitis A", "Giardiasis", "Cryptosporidiosis"]

const locations = [
  { name: "Bangalore City Center", lat: 12.97, lon: 77.59, region: "Karnataka", country: "India" },
  { name: "Bangalore South", lat: 12.85, lon: 77.52, region: "Karnataka", country: "India" },
  { name: "Bangalore North", lat: 13.08, lon: 77.68, region: "Karnataka", country: "India" },
  { name: "Bangalore East", lat: 12.95, lon: 77.75, region: "Karnataka", country: "India" },
  { name: "Bangalore West", lat: 12.98, lon: 77.45, region: "Karnataka", country: "India" },
]

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("Connected to MongoDB")

    // Clear existing data
    await DiseaseData.deleteMany({})
    await OutbreakAlert.deleteMany({})
    await Location.deleteMany({})
    await LocationAlert.deleteMany({})

    const seedLocations = locations.map((loc) => ({
      locationName: loc.name,
      latitude: loc.lat,
      longitude: loc.lon,
      region: loc.region,
      country: loc.country,
      populationDensity: Math.floor(Math.random() * 10000) + 2000,
      waterQualityIndex: Math.random() * 100,
      riskLevel: ["Low", "Medium", "High"][Math.floor(Math.random() * 3)],
      isActive: true,
    }))

    const savedLocations = await Location.insertMany(seedLocations)
    console.log(`✅ Seeded ${savedLocations.length} locations`)

    // Generate sample data for last 60 days
    const now = new Date()
    const sampleData = []

    for (let dayOffset = 60; dayOffset >= 0; dayOffset--) {
      const date = new Date(now)
      date.setDate(date.getDate() - dayOffset)

      diseases.forEach((disease) => {
        savedLocations.forEach((location) => {
          const baselineCases = Math.floor(Math.random() * 50) + 10
          const spikeProbability = dayOffset % 15 === 0 ? 0.7 : 0.1
          const isSpike = Math.random() < spikeProbability

          sampleData.push({
            diseaseName: disease,
            date: date,
            totalCases: isSpike ? baselineCases * 3 : baselineCases,
            newCases: Math.floor(Math.random() * 20) + (isSpike ? 30 : 5),
            latitude: location.latitude + (Math.random() - 0.5) * 0.1,
            longitude: location.longitude + (Math.random() - 0.5) * 0.1,
            region: location.region,
            isSpike: isSpike,
            anomalyScore: isSpike ? Math.random() * 2 + 1.5 : Math.random() * 0.5,
            probability: Math.random(),
          })
        })
      })
    }

    await DiseaseData.insertMany(sampleData)
    console.log(`✅ Seeded ${sampleData.length} disease records`)

    // Create outbreak alerts for detected spikes
    const outbreakAlerts = [
      {
        diseaseName: "Cholera",
        detectionDate: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
        severity: "High",
        affectedRegion: "Bangalore",
        totalCasesDetected: 150,
        isActive: true,
        description: "Cholera outbreak detected in Bangalore region",
      },
      {
        diseaseName: "Typhoid",
        detectionDate: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
        severity: "Medium",
        affectedRegion: "Bangalore",
        totalCasesDetected: 85,
        isActive: false,
        description: "Typhoid spike detected",
      },
    ]

    await OutbreakAlert.insertMany(outbreakAlerts)
    console.log(`✅ Seeded ${outbreakAlerts.length} outbreak alerts`)

    const locationAlerts = []
    for (const location of savedLocations) {
      for (const disease of diseases) {
        const locationData = sampleData.filter(
          (d) =>
            d.diseaseName === disease &&
            Math.abs(d.latitude - location.latitude) < 0.15 &&
            Math.abs(d.longitude - location.longitude) < 0.15,
        )

        if (locationData.length > 5) {
          const anomalyScore = calculateAnomalyScore(locationData)
          const hasOutbreak = detectOutbreak(locationData, 1.5)

          if (anomalyScore > 0.8 || hasOutbreak) {
            let severity = "Minor"
            if (anomalyScore > 0.5) severity = "Moderate"
            if (anomalyScore > 1.0) severity = "Serious"
            if (anomalyScore > 2.0) severity = "Critical"

            if (severity === "Serious" || severity === "Critical") {
              const totalCases = locationData.reduce((sum, d) => sum + d.totalCases, 0)

              locationAlerts.push({
                locationId: location._id,
                locationName: location.locationName,
                diseaseName: disease,
                anomalySeverity: severity,
                totalCasesInLocation: totalCases,
                anomalyScore: anomalyScore,
                latitude: location.latitude,
                longitude: location.longitude,
                isActive: true,
                alertMessage: `${severity} anomaly detected for ${disease} in ${location.locationName}. Total cases: ${totalCases}`,
                detectionDate: new Date(now.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000),
              })
            }
          }
        }
      }
    }

    if (locationAlerts.length > 0) {
      await LocationAlert.insertMany(locationAlerts)
      console.log(`✅ Seeded ${locationAlerts.length} location-based alerts`)
    }

    console.log("✅ Database seeding completed successfully")
    process.exit(0)
  } catch (err) {
    console.error("❌ Seeding error:", err)
    process.exit(1)
  }
}

seedDatabase()
