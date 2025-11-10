"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, MapPin } from "lucide-react"

export default function DemoDashboard() {
  const demoLocations = [
    { name: "Downtown Water Treatment", alerts: 3, cases: 45, risk: "High" },
    { name: "North District Pipeline", alerts: 1, cases: 12, risk: "Low" },
    { name: "East Side Distribution", alerts: 2, cases: 28, risk: "Medium" },
    { name: "West Valley Reservoir", alerts: 4, cases: 67, risk: "Critical" },
  ]

  const demoAlerts = [
    { disease: "Cholera", location: "West Valley Reservoir", severity: "Critical", time: "2 min ago" },
    { disease: "Typhoid", location: "Downtown Water Treatment", severity: "Serious", time: "15 min ago" },
    { disease: "Dysentery", location: "East Side Distribution", severity: "Moderate", time: "1 hour ago" },
  ]

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-400">Active Locations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-slate-500 mt-1">Monitored</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-400">Total Cases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-400">152</div>
            <p className="text-xs text-slate-500 mt-1">This week</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-400">Critical Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-400">4</div>
            <p className="text-xs text-slate-500 mt-1">Needs attention</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-400">Detection Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">94%</div>
            <p className="text-xs text-slate-500 mt-1">Anomalies caught</p>
          </CardContent>
        </Card>
      </div>

      {/* Locations and Alerts */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-cyan-400" />
              Monitored Locations
            </CardTitle>
            <CardDescription>Real-time outbreak hotspots</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {demoLocations.map((loc, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-white">{loc.name}</span>
                  <Badge
                    variant={loc.risk === "Critical" ? "destructive" : loc.risk === "High" ? "secondary" : "outline"}
                  >
                    {loc.risk}
                  </Badge>
                </div>
                <p className="text-sm text-slate-400">
                  {loc.alerts} alerts • {loc.cases} cases
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-400" />
              Recent Serious Anomalies
            </CardTitle>
            <CardDescription>Disease-specific alerts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {demoAlerts.map((alert, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-white">{alert.disease}</span>
                  <Badge variant="outline">{alert.severity}</Badge>
                </div>
                <p className="text-sm text-slate-400">{alert.location}</p>
                <p className="text-xs text-slate-500 mt-1">{alert.time}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
