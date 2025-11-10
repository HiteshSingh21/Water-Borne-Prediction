const express = require("express")
const authMiddleware = require("../middleware/auth")
const DiseaseData = require("../models/DiseaseData")

const router = express.Router()

router.get("/all", authMiddleware, async (req, res) => {
  try {
    const diseases = ["Cholera", "Typhoid", "Dysentery", "Hepatitis A", "Giardiasis", "Cryptosporidiosis"]

    const allDiseaseInfo = {}

    for (const disease of diseases) {
      const records = await DiseaseData.find({ diseaseName: disease }).sort({ date: -1 }).limit(100)

      allDiseaseInfo[disease] = {
        name: disease,
        latestUpdate: records[0]?.date,
        totalCasesAllTime: records.reduce((sum, r) => sum + r.totalCases, 0),
        lastMonthCases: records
          .filter((r) => new Date(r.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000))
          .reduce((sum, r) => sum + r.newCases, 0),
        records: records,
      }
    }

    res.json({
      status: "success",
      diseases: allDiseaseInfo,
    })
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch disease data", details: err.message })
  }
})

module.exports = router
