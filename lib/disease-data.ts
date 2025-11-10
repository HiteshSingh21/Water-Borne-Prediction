export const diseaseColors: Record<string, string> = {
  cholera: "#ef4444",
  typhoid: "#f97316",
  dysentery: "#eab308",
  hepatitisA: "#84cc16",
  crypto: "#06b6d4",
  rotavirus: "#8b5cf6",
}

export const diseases = [
  { id: "cholera", name: "Cholera", color: diseaseColors.cholera },
  { id: "typhoid", name: "Typhoid", color: diseaseColors.typhoid },
  { id: "dysentery", name: "Dysentery", color: diseaseColors.dysentery },
  { id: "hepatitisA", name: "Hepatitis A", color: diseaseColors.hepatitisA },
  { id: "crypto", name: "Cryptosporidium", color: diseaseColors.crypto },
  { id: "rotavirus", name: "Rotavirus", color: diseaseColors.rotavirus },
]

export const locations = [
  { id: "region-a", name: "Region A", severity: "critical", cases: 290 },
  { id: "region-b", name: "Region B", severity: "high", cases: 123 },
  { id: "region-c", name: "Region C", severity: "medium", cases: 112 },
  { id: "region-d", name: "Region D", severity: "low", cases: 12 },
]

/**
 * Generate mock disease case data for a given disease and number of days
 */
export function generateDiseaseCaseData(diseaseId: string, days = 30) {
  const data = []
  let baseValue = 50

  for (let i = 0; i < days; i++) {
    const noise = Math.random() * 20 - 10
    const trend = i > days / 2 ? (i - days / 2) * 0.8 : 0
    baseValue = Math.max(baseValue + noise + trend, 20)

    data.push({
      day: i + 1,
      cases: Math.round(baseValue),
      date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    })
  }

  return data
}

/**
 * Generate mock alert data
 */
export function generateAlerts() {
  return [
    {
      id: 1,
      title: "Cholera Spike in Region A",
      description: "156 cases detected. 12% increase from last week",
      severity: "critical",
      time: "2 hours ago",
      disease: "cholera",
      location: "region-a",
    },
    {
      id: 2,
      title: "Typhoid Outbreak Alert",
      description: "Multiple clusters detected across Region A and B",
      severity: "critical",
      time: "4 hours ago",
      disease: "typhoid",
      location: "region-a",
    },
    {
      id: 3,
      title: "Dysentery Cases Declining",
      description: "89 active cases. 2% decrease trend continues",
      severity: "high",
      time: "6 hours ago",
      disease: "dysentery",
      location: "region-b",
    },
  ]
}

/**
 * Severity levels for standardization
 */
export const severityLevels = {
  low: { label: "Low", value: 1, color: "green" },
  medium: { label: "Medium", value: 2, color: "yellow" },
  high: { label: "High", value: 3, color: "orange" },
  critical: { label: "Critical", value: 4, color: "red" },
}

/**
 * Calculate statistics from case data
 */
export function calculateStats(caseData: Array<{ cases: number }>) {
  if (caseData.length === 0) return { avg: 0, max: 0, min: 0, trend: 0 }

  const cases = caseData.map((d) => d.cases)
  const avg = Math.round(cases.reduce((a, b) => a + b, 0) / cases.length)
  const max = Math.max(...cases)
  const min = Math.min(...cases)
  const trend = caseData.length > 1 ? Math.round(((cases[cases.length - 1] - cases[0]) / cases[0]) * 100) : 0

  return { avg, max, min, trend }
}
