"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const spreadData = [
  {
    location: "Region A",
    diseases: [
      { name: "Cholera", severity: "critical", cases: 156 },
      { name: "Typhoid", severity: "critical", cases: 134 },
    ],
    totalCases: 290,
    status: "Active Outbreak",
  },
  {
    location: "Region B",
    diseases: [
      { name: "Dysentery", severity: "high", cases: 89 },
      { name: "Rotavirus", severity: "medium", cases: 34 },
    ],
    totalCases: 123,
    status: "Under Control",
  },
  {
    location: "Region C",
    diseases: [
      { name: "Hepatitis A", severity: "medium", cases: 67 },
      { name: "Cryptosporidium", severity: "low", cases: 45 },
    ],
    totalCases: 112,
    status: "Declining",
  },
  {
    location: "Region D",
    diseases: [{ name: "Rotavirus", severity: "low", cases: 12 }],
    totalCases: 12,
    status: "Contained",
  },
]

export function DiseaseSpreadMap({ dateRange }: { dateRange: string }) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/20 text-red-400"
      case "high":
        return "bg-orange-500/20 text-orange-400"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400"
      default:
        return "bg-green-500/20 text-green-400"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active Outbreak":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "Under Control":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30"
      case "Declining":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      default:
        return "bg-green-500/20 text-green-400 border-green-500/30"
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {spreadData.map((region) => (
        <Card key={region.location} className="bg-slate-800/50 border-slate-700 p-4">
          <div className="mb-3">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-slate-200">{region.location}</h4>
              <Badge variant="outline" className={getStatusColor(region.status)}>
                {region.status}
              </Badge>
            </div>
            <p className="text-sm text-slate-400">Total Cases: {region.totalCases}</p>
          </div>

          <div className="space-y-2">
            {region.diseases.map((disease) => (
              <div key={disease.name} className="flex items-center justify-between p-2 bg-slate-700/30 rounded">
                <span className="text-sm text-slate-300">{disease.name}</span>
                <Badge className={getSeverityColor(disease.severity)}>{disease.cases}</Badge>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  )
}
