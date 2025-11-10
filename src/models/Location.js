const mongoose = require("mongoose")

const locationSchema = new mongoose.Schema({
  locationName: {
    type: String,
    required: true,
  },
  latitude: {
    type: Number,
    required: true,
  },
  longitude: {
    type: Number,
    required: true,
  },
  region: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    default: "Unknown",
  },
  populationDensity: {
    type: Number,
    default: 0,
  },
  waterQualityIndex: {
    type: Number,
    default: 0,
  },
  riskLevel: {
    type: String,
    enum: ["Low", "Medium", "High", "Critical"],
    default: "Medium",
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

locationSchema.index({ latitude: 1, longitude: 1 })
locationSchema.index({ region: 1 })

module.exports = mongoose.model("Location", locationSchema)
