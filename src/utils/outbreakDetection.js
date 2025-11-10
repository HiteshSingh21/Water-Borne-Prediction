const detectOutbreak = (diseaseData, threshold = 2.0) => {
  if (!diseaseData || diseaseData.length < 3) return false

  // Calculate mean and standard deviation
  const mean = diseaseData.reduce((sum, d) => sum + d.totalCases, 0) / diseaseData.length
  const variance = diseaseData.reduce((sum, d) => sum + Math.pow(d.totalCases - mean, 2), 0) / diseaseData.length
  const stdDev = Math.sqrt(variance)

  // Get latest data point
  const latestPoint = diseaseData[diseaseData.length - 1]
  const zScore = (latestPoint.totalCases - mean) / (stdDev || 1)

  // Outbreak if z-score exceeds threshold
  return Math.abs(zScore) > threshold
}

const calculateAnomalyScore = (diseaseData) => {
  if (!diseaseData || diseaseData.length === 0) return 0

  const recent = diseaseData.slice(-7)
  const older = diseaseData.slice(-14, -7)

  const recentAvg = recent.reduce((sum, d) => sum + d.totalCases, 0) / recent.length
  const olderAvg = older.reduce((sum, d) => sum + d.totalCases, 0) / older.length || 1

  return (recentAvg - olderAvg) / olderAvg
}

module.exports = { detectOutbreak, calculateAnomalyScore }
