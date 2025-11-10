const mongoose = require("mongoose")

const outbreakAlertSchema = new mongoose.Schema({
  diseaseName: {
    type: String,
    required: true,
  },
  detectionDate: {
    type: Date,
    required: true,
  },
  severity: {
    type: String,
    enum: ["Low", "Medium", "High", "Critical"],
    default: "Medium",
  },
  affectedRegion: String,
  totalCasesDetected: {
    type: Number,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  description: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

module.exports = mongoose.model("OutbreakAlert", outbreakAlertSchema)
