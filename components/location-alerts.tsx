"use client"

import { Badge } from "@/components/ui/badge"
import { MapPin } from "lucide-react"

const locationData = [
  {
    id: 1,
    name: "Region A",
    cases: 156,
    severity: "critical",
    diseases: ["Cholera", "Typhoid"],
  },
  {
    id: 2,
    name: "Region B",
    cases: 89,
    severity: "high",
    diseases: ["Dysentery"],
  },
  {
    id: 3,
    name: "Region C",
    cases: 34,
    severity: "medium",
    diseases: ["Rotavirus"],
  },
  {
    id: 4,
    name: "Region D",
    cases: 12,
    severity: "low",
    diseases: ["Hepatitis A"],
  },
]

export function LocationAlerts() {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "high":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      default:
        return "bg-green-500/20 text-green-400 border-green-500/30"
    }
  }

  return (
    <div className="space-y-3">
      {locationData.map((location) => (
        <div
          key={location.id}
          className="p-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-colors"
        >
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
              <span className="font-medium text-slate-200">{location.name}</span>
            </div>
            <Badge variant="outline" className={getSeverityColor(location.severity)}>
              {location.cases}
            </Badge>
          </div>
          <div className="flex gap-1 flex-wrap">
            {location.diseases.map((disease) => (
              <Badge key={disease} variant="secondary" className="text-xs">
                {disease}
              </Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
