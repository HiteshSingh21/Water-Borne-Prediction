"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, AlertCircle, AlertOctagon } from "lucide-react"

interface Alert {
  id: string
  disease: string
  location: string
  severity: "Minor" | "Moderate" | "Serious" | "Critical"
  casesCount: number
  timestamp: string
}

const severityConfig = {
  Minor: { color: "bg-blue-500", icon: AlertCircle },
  Moderate: { color: "bg-yellow-500", icon: AlertTriangle },
  Serious: { color: "bg-orange-500", icon: AlertTriangle },
  Critical: { color: "bg-red-500", icon: AlertOctagon },
}

export default function AlertsList({ alerts }: { alerts: Alert[] }) {
  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle>Recent Location-Based Alerts</CardTitle>
        <CardDescription>Serious anomalies detected across monitored locations</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.length === 0 ? (
            <p className="text-slate-400 text-center py-8">No alerts at this time</p>
          ) : (
            alerts.map((alert) => {
              const config = severityConfig[alert.severity as keyof typeof severityConfig]
              const Icon = config.icon
              return (
                <div
                  key={alert.id}
                  className="flex items-start justify-between p-4 rounded-lg bg-slate-800/50 border border-slate-700"
                >
                  <div className="flex items-start gap-4">
                    <div className={`${config.color} p-2 rounded-lg`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-white">{alert.disease}</p>
                      <p className="text-sm text-slate-400">{alert.location}</p>
                      <p className="text-xs text-slate-500 mt-1">{new Date(alert.timestamp).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={config.color}>{alert.severity}</Badge>
                    <p className="text-sm font-mono text-slate-300 mt-2">{alert.casesCount} cases</p>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
