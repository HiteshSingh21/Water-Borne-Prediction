export interface CaseData {
  date: string
  cases: number
  [key: string]: unknown
}

export interface AlertData {
  id: string | number
  title: string
  severity: "low" | "medium" | "high" | "critical"
  [key: string]: unknown
}

/**
 * Format case data for charts
 */
export function formatCaseDataForChart(data: CaseData[], label = "cases") {
  return data.map((item) => ({
    date: new Date(item.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    [label]: item.cases,
    ...item,
  }))
}

/**
 * Sort alerts by severity
 */
export function sortAlertsBySeverity(alerts: AlertData[]): AlertData[] {
  const severityOrder = { critical: 4, high: 3, medium: 2, low: 1 }
  return [...alerts].sort((a, b) => severityOrder[b.severity] - severityOrder[a.severity])
}

/**
 * Filter alerts by severity level
 */
export function filterAlertsBySeverity(alerts: AlertData[], severity: string): AlertData[] {
  return alerts.filter((alert) => alert.severity === severity)
}

/**
 * Calculate percentage change
 */
export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return 0
  return Math.round(((current - previous) / previous) * 100)
}

/**
 * Group data by time period
 */
export function groupDataByPeriod(
  data: CaseData[],
  periodDays: number,
): Array<{ period: string; sum: number; average: number }> {
  const grouped: Record<string, number[]> = {}

  data.forEach((item) => {
    const date = new Date(item.date)
    const periodStart = new Date(date)
    periodStart.setDate(periodStart.getDate() - (date.getDate() % periodDays))
    const key = periodStart.toISOString().split("T")[0]

    if (!grouped[key]) grouped[key] = []
    grouped[key].push(item.cases)
  })

  return Object.entries(grouped).map(([period, values]) => ({
    period,
    sum: values.reduce((a, b) => a + b, 0),
    average: Math.round(values.reduce((a, b) => a + b, 0) / values.length),
  }))
}
