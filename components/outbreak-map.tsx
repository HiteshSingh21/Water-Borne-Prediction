"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, AlertTriangle } from "lucide-react"

interface Location {
  id: string
  name: string
  latitude: number
  longitude: number
  activeAlerts: number
  lastUpdate: string
}

export default function OutbreakMap({ locations }: { locations: Location[] }) {
  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle>Monitored Locations</CardTitle>
        <CardDescription>Geospatial outbreak hotspots</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {locations.length === 0 ? (
            <p className="text-slate-400 text-center py-8">No locations available</p>
          ) : (
            locations.map((location) => (
              <div
                key={location.id}
                className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-cyan-400" />
                  <div>
                    <p className="font-medium text-white">{location.name}</p>
                    <p className="text-xs text-slate-400">
                      {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {location.activeAlerts > 0 && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-red-500/20 rounded-full border border-red-500/30">
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                      <span className="text-sm text-red-300">{location.activeAlerts}</span>
                    </div>
                  )}
                  <span className="text-xs text-slate-500">{new Date(location.lastUpdate).toLocaleTimeString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
