const validateLocationCoordinates = (latitude, longitude) => {
  const lat = Number.parseFloat(latitude)
  const lon = Number.parseFloat(longitude)

  if (isNaN(lat) || isNaN(lon)) {
    throw new Error("Invalid coordinates: must be numbers")
  }

  if (lat < -90 || lat > 90) {
    throw new Error("Invalid latitude: must be between -90 and 90")
  }

  if (lon < -180 || lon > 180) {
    throw new Error("Invalid longitude: must be between -180 and 180")
  }

  return { lat, lon }
}

const validateDiseaseName = (diseaseName) => {
  const allowedDiseases = ["Cholera", "Typhoid", "Dysentery", "Hepatitis A", "Giardiasis", "Cryptosporidiosis"]

  if (!allowedDiseases.includes(diseaseName)) {
    throw new Error(`Invalid disease: ${diseaseName}. Must be one of: ${allowedDiseases.join(", ")}`)
  }

  return diseaseName
}

const validateDateRange = (startDate, endDate) => {
  const start = new Date(startDate)
  const end = new Date(endDate)

  if (isNaN(start.getTime())) {
    throw new Error("Invalid startDate format")
  }

  if (isNaN(end.getTime())) {
    throw new Error("Invalid endDate format")
  }

  if (start > end) {
    throw new Error("startDate must be before endDate")
  }

  // Prevent queries for too long periods
  const daysDifference = Math.ceil((end - start) / (1000 * 60 * 60 * 24))
  if (daysDifference > 365) {
    throw new Error("Date range cannot exceed 365 days")
  }

  return { start, end }
}

const validateAnomalyScore = (score) => {
  const numScore = Number.parseFloat(score)

  if (isNaN(numScore)) {
    console.warn("[v0] Anomaly score is NaN, returning 0")
    return 0
  }

  if (numScore < 0) {
    console.warn("[v0] Negative anomaly score detected, using absolute value")
    return Math.abs(numScore)
  }

  return numScore
}

const validateCaseCounts = (totalCases, newCases) => {
  const total = Number.parseInt(totalCases)
  const newCasesInt = Number.parseInt(newCases)

  if (isNaN(total) || total < 0) {
    throw new Error("totalCases must be a non-negative integer")
  }

  if (isNaN(newCasesInt) || newCasesInt < 0) {
    throw new Error("newCases must be a non-negative integer")
  }

  if (newCasesInt > total) {
    console.warn("[v0] newCases exceeds totalCases, capping newCases to totalCases")
    return { total, newCases: total }
  }

  return { total, newCases: newCasesInt }
}

const aggregateLocationData = (records, groupBy = "date") => {
  if (!Array.isArray(records) || records.length === 0) {
    return {}
  }

  const aggregated = {}

  records.forEach((record) => {
    const key = record[groupBy]?.toString() || "unknown"

    if (!aggregated[key]) {
      aggregated[key] = {
        totalCases: 0,
        newCases: 0,
        count: 0,
        anomalyScores: [],
        locations: [],
      }
    }

    aggregated[key].totalCases += record.totalCases || 0
    aggregated[key].newCases += record.newCases || 0
    aggregated[key].count += 1
    aggregated[key].anomalyScores.push(validateAnomalyScore(record.anomalyScore))

    if (record.region) {
      aggregated[key].locations.push(record.region)
    }
  })

  // Calculate averages
  Object.keys(aggregated).forEach((key) => {
    const data = aggregated[key]
    data.averageAnomalyScore = data.anomalyScores.reduce((a, b) => a + b, 0) / data.count || 0
    data.uniqueLocations = [...new Set(data.locations)]
  })

  return aggregated
}

const sanitizeResponse = (data) => {
  // Remove circular references and invalid values
  return JSON.parse(
    JSON.stringify(data, (key, value) => {
      if (typeof value === "number" && !isFinite(value)) {
        console.warn(`[v0] Non-finite number detected for key: ${key}, replacing with 0`)
        return 0
      }
      return value
    }),
  )
}

const validateSeverityLevel = (severity) => {
  const allowedLevels = ["Low", "Medium", "High", "Critical", "Minor", "Moderate", "Serious"]

  if (!allowedLevels.includes(severity)) {
    console.warn(`[v0] Invalid severity level: ${severity}, defaulting to "Medium"`)
    return "Medium"
  }

  return severity
}

const validatePagination = (limit = 20, skip = 0) => {
  const l = Number.parseInt(limit)
  const s = Number.parseInt(skip)

  if (isNaN(l) || l < 1 || l > 1000) {
    console.warn("[v0] Invalid limit, using default 20")
    return { limit: 20, skip: Math.max(0, s) }
  }

  if (isNaN(s) || s < 0) {
    console.warn("[v0] Invalid skip, using 0")
    return { limit: l, skip: 0 }
  }

  return { limit: l, skip: s }
}

const validateGeospatialRadius = (radius = 50) => {
  const r = Number.parseFloat(radius)

  if (isNaN(r) || r <= 0 || r > 5000) {
    console.warn("[v0] Invalid radius, using default 50km")
    return 50
  }

  return r
}

module.exports = {
  validateLocationCoordinates,
  validateDiseaseName,
  validateDateRange,
  validateAnomalyScore,
  validateCaseCounts,
  aggregateLocationData,
  sanitizeResponse,
  validateSeverityLevel,
  validatePagination,
  validateGeospatialRadius,
}
