const mongoose = require("mongoose")

const diseaseDataSchema = new mongoose.Schema({
  diseaseName: {
    type: String,
    required: true,
    enum: ["Cholera", "Typhoid", "Dysentery", "Hepatitis A", "Giardiasis", "Cryptosporidiosis"],
  },
  date: {
    type: Date,
    required: true,
  },
  totalCases: {
    type: Number,
    required: true,
    default: 0,
  },
  newCases: {
    type: Number,
    required: true,
    default: 0,
  },
  latitude: {
    type: Number,
  },
  longitude: {
    type: Number,
  },
  region: {
    type: String,
  },
  isSpike: {
    type: Boolean,
    default: false,
  },
  anomalyScore: {
    type: Number,
    default: 0,
  },
  probability: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

// Index for efficient queries
diseaseDataSchema.index({ diseaseName: 1, date: -1 })
diseaseDataSchema.index({ date: -1 })

module.exports = mongoose.model("DiseaseData", diseaseDataSchema)
