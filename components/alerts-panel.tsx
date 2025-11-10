"use client"

import { Badge } from "@/components/ui/badge"
import { AlertTriangle } from "lucide-react"

const alerts = [
  {
    id: 1,
    title: "Cholera Spike in Region A",
    description: "156 cases detected. 12% increase from last week",
    severity: "critical",
    time: "2 hours ago",
  },
  {
    id: 2,
    title: "Typhoid Outbreak Alert",
    description: "Multiple clusters detected across Region A and B",
    severity: "critical",
    time: "4 hours ago",
  },
  {
    id: 3,
    title: "Dysentery Cases Declining",
    description: "89 active cases. 2% decrease trend continues",
    severity: "high",
    time: "6 hours ago",
  },
]

export function AlertsPanel() {
  return (
    <div className="space-y-3">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className="p-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-slate-600 transition-colors"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-medium text-slate-200 text-sm">{alert.title}</h4>
                <Badge
                  variant="outline"
                  className={
                    alert.severity === "critical" ? "bg-red-500/20 text-red-400" : "bg-orange-500/20 text-orange-400"
                  }
                >
                  {alert.severity}
                </Badge>
              </div>
              <p className="text-xs text-slate-400 mb-2">{alert.description}</p>
              <span className="text-xs text-slate-500">{alert.time}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
