const mongoose = require("mongoose")

const csvUploadSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  fileName: {
    type: String,
    required: true,
  },
  uploadDate: {
    type: Date,
    default: Date.now,
  },
  recordsProcessed: {
    type: Number,
    default: 0,
  },
  anomaliesFound: {
    type: Number,
    default: 0,
  },
  diseasesDetected: [
    {
      type: String,
      enum: ["Cholera", "Typhoid", "Dysentery", "Hepatitis A", "Giardiasis", "Cryptosporidiosis"],
    },
  ],
  status: {
    type: String,
    enum: ["processing", "completed", "failed"],
    default: "processing",
  },
  errorMessage: String,
  analysisResults: mongoose.Schema.Types.Mixed,
})

module.exports = mongoose.model("CSVUpload", csvUploadSchema)
