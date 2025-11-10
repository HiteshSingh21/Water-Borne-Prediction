"use client"

import { Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Area, AreaChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const forecastData = [
  { day: 85, actual: 92, forecast: 92, upper: 92, lower: 92 },
  { day: 86, actual: 90, forecast: 90, upper: 90, lower: 90 },
  { day: 87, actual: null, forecast: 88, upper: 95, lower: 81 },
  { day: 88, actual: null, forecast: 87, upper: 96, lower: 78 },
  { day: 89, actual: null, forecast: 86, upper: 97, lower: 75 },
  { day: 90, actual: null, forecast: 85, upper: 98, lower: 72 },
  { day: 91, actual: null, forecast: 83, upper: 99, lower: 67 },
  { day: 92, actual: null, forecast: 81, upper: 100, lower: 62 },
  { day: 93, actual: null, forecast: 79, upper: 101, lower: 57 },
  { day: 94, actual: null, forecast: 77, upper: 102, lower: 52 },
  { day: 95, actual: null, forecast: 75, upper: 103, lower: 47 },
  { day: 96, actual: null, forecast: 73, upper: 104, lower: 42 },
  { day: 97, actual: null, forecast: 71, upper: 105, lower: 37 },
  { day: 98, actual: null, forecast: 69, upper: 106, lower: 32 },
  { day: 99, actual: null, forecast: 67, upper: 107, lower: 27 },
  { day: 100, actual: null, forecast: 65, upper: 108, lower: 22 },
]

export function InteractiveForecast({ disease }: { disease: string }) {
  const confidence = 87

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-slate-800/50 rounded-lg">
          <p className="text-sm text-slate-400 mb-1">Forecast Period</p>
          <p className="text-2xl font-bold text-cyan-400">15 Days</p>
        </div>
        <div className="p-4 bg-slate-800/50 rounded-lg">
          <p className="text-sm text-slate-400 mb-1">Model Confidence</p>
          <p className="text-2xl font-bold text-green-400">{confidence}%</p>
        </div>
        <div className="p-4 bg-slate-800/50 rounded-lg">
          <p className="text-sm text-slate-400 mb-1">Projected Trend</p>
          <p className="text-2xl font-bold text-blue-400">Declining</p>
        </div>
      </div>

      <ChartContainer
        config={{
          forecast: { label: "Forecast", color: "#8b5cf6" },
          actual: { label: "Historical", color: "#06b6d4" },
        }}
        className="h-[400px]"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={forecastData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#334155" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#334155" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="day" tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area type="monotone" dataKey="upper" fill="url(#colorConfidence)" stroke="none" />
            <Area type="monotone" dataKey="lower" fill="url(#colorConfidence)" stroke="none" />
            <Line type="monotone" dataKey="actual" stroke="#06b6d4" strokeWidth={2} dot={false} />
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="#8b5cf6"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>

      <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
        <h4 className="font-semibold text-slate-200 mb-2">Forecast Insights</h4>
        <ul className="space-y-2 text-sm text-slate-400">
          <li>• Expected decline of 5-8 cases per day over the next 15 days</li>
          <li>• Confidence interval widens with forecast horizon (shown as shaded area)</li>
          <li>• Model accounts for seasonal patterns and historical anomalies</li>
          <li>• If actual cases exceed upper bound, outbreak may be accelerating</li>
        </ul>
      </div>
    </div>
  )
}
