const mongoose = require("mongoose")

const locationAlertSchema = new mongoose.Schema({
  locationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Location",
    required: true,
  },
  locationName: {
    type: String,
    required: true,
  },
  diseaseName: {
    type: String,
    required: true,
    enum: ["Cholera", "Typhoid", "Dysentery", "Hepatitis A", "Giardiasis", "Cryptosporidiosis"],
  },
  anomalySeverity: {
    type: String,
    enum: ["Minor", "Moderate", "Serious", "Critical"],
    default: "Moderate",
  },
  totalCasesInLocation: {
    type: Number,
    required: true,
  },
  anomalyScore: {
    type: Number,
    required: true,
  },
  detectionDate: {
    type: Date,
    default: Date.now,
  },
  latitude: Number,
  longitude: Number,
  isActive: {
    type: Boolean,
    default: true,
  },
  alertMessage: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

locationAlertSchema.index({ locationId: 1, diseaseName: 1 })
locationAlertSchema.index({ detectionDate: -1 })
locationAlertSchema.index({ anomalySeverity: 1 })

module.exports = mongoose.model("LocationAlert", locationAlertSchema)
