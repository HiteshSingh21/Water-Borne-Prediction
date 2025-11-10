"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"

const anomalyData = [
  { day: 10, value: 55, anomaly: false },
  { day: 20, value: 62, anomaly: false },
  { day: 30, value: 58, anomaly: false },
  { day: 35, value: 85, anomaly: true }, // Spike detected
  { day: 40, value: 72, anomaly: false },
  { day: 45, value: 68, anomaly: false },
  { day: 50, value: 75, anomaly: false },
  { day: 55, value: 92, anomaly: true }, // Another spike
  { day: 60, value: 88, anomaly: true },
  { day: 65, value: 80, anomaly: false },
  { day: 70, value: 85, anomaly: false },
  { day: 75, value: 95, anomaly: true }, // Major spike
  { day: 80, value: 98, anomaly: true },
  { day: 85, value: 92, anomaly: false },
  { day: 90, value: 88, anomaly: false },
]

export function AnomalyDetection({ disease }: { disease: string }) {
  const anomalies = anomalyData.filter((d) => d.anomaly).length
  const threshold = 75

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-slate-800/50 rounded-lg">
          <p className="text-sm text-slate-400 mb-1">Anomalies Detected</p>
          <p className="text-2xl font-bold text-red-400">{anomalies}</p>
        </div>
        <div className="p-4 bg-slate-800/50 rounded-lg">
          <p className="text-sm text-slate-400 mb-1">Alert Threshold</p>
          <p className="text-2xl font-bold text-cyan-400">{threshold}</p>
        </div>
        <div className="p-4 bg-slate-800/50 rounded-lg">
          <p className="text-sm text-slate-400 mb-1">Avg Spike Magnitude</p>
          <p className="text-2xl font-bold text-yellow-400">+18%</p>
        </div>
      </div>

      <ChartContainer
        config={{
          value: { label: "Daily Cases", color: "#06b6d4" },
        }}
        className="h-[350px]"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={anomalyData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="day" tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ReferenceLine
              y={threshold}
              stroke="#ef4444"
              strokeDasharray="5 5"
              label={{ value: "Threshold", fill: "#ef4444" }}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="#06b6d4" />
            {anomalyData.map((item, idx) =>
              item.anomaly ? (
                <Bar
                  key={idx}
                  dataKey={`custom-${idx}`}
                  data={[{ ...item, [`custom-${idx}`]: item.value }]}
                  fill="#ef4444"
                  radius={[4, 4, 0, 0]}
                />
              ) : null,
            )}
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>

      <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
        <h4 className="font-semibold text-slate-200 mb-3">Detected Spikes</h4>
        <div className="space-y-2">
          {[
            { day: 35, magnitude: "+55%", severity: "high" },
            { day: 55, magnitude: "+58%", severity: "critical" },
            { day: 75, magnitude: "+72%", severity: "critical" },
          ].map((spike, idx) => (
            <div key={idx} className="flex items-center justify-between p-2 bg-slate-700/50 rounded">
              <span className="text-sm text-slate-300">Day {spike.day}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-red-400">{spike.magnitude}</span>
                <Badge
                  className={
                    spike.severity === "critical" ? "bg-red-500/20 text-red-400" : "bg-orange-500/20 text-orange-400"
                  }
                >
                  {spike.severity}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
