const csv = require("csv-parser")
const fs = require("fs")

/**
 * Parse CSV file and validate records
 */
async function parseCSVFile(filePath) {
  const records = []

  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => {
        records.push(row)
      })
      .on("end", () => {
        resolve(records)
      })
      .on("error", reject)
  })
}

/**
 * Validate disease data record
 */
function validateRecord(record) {
  const validDiseases = ["Cholera", "Typhoid", "Dysentery", "Hepatitis A", "Giardiasis", "Cryptosporidiosis"]

  const validated = {
    date: new Date(record.date),
    diseaseName: record.disease || record.diseaseName,
    totalCases: Number.parseInt(record.totalCases) || 0,
    newCases: Number.parseInt(record.newCases) || 0,
    region: record.location || record.region || "Unknown",
    latitude: Number.parseFloat(record.latitude) || null,
    longitude: Number.parseFloat(record.longitude) || null,
  }

  // Check if disease is valid
  if (!validDiseases.includes(validated.diseaseName)) {
    return null
  }

  // Check required fields
  if (!validated.date || !validated.diseaseName || validated.totalCases < 0) {
    return null
  }

  return validated
}

/**
 * Filter and validate all records from CSV
 */
function filterValidRecords(records) {
  return records.map((record) => validateRecord(record)).filter((record) => record !== null)
}

module.exports = {
  parseCSVFile,
  validateRecord,
  filterValidRecords,
}
