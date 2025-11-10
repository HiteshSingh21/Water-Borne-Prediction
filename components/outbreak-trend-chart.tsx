"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const trendData = [
  { date: "Day 1", cholera: 120, typhoid: 95, dysentery: 60, hepatitisA: 45, crypto: 30, rotavirus: 20 },
  { date: "Day 5", cholera: 135, typhoid: 110, dysentery: 58, hepatitisA: 48, crypto: 32, rotavirus: 22 },
  { date: "Day 10", cholera: 150, typhoid: 128, dysentery: 65, hepatitisA: 52, crypto: 35, rotavirus: 25 },
  { date: "Day 15", cholera: 156, typhoid: 134, dysentery: 72, hepatitisA: 55, crypto: 40, rotavirus: 28 },
  { date: "Day 20", cholera: 148, typhoid: 125, dysentery: 68, hepatitisA: 58, crypto: 38, rotavirus: 30 },
  { date: "Day 25", cholera: 152, typhoid: 130, dysentery: 75, hepatitisA: 62, crypto: 42, rotavirus: 32 },
  { date: "Day 30", cholera: 156, typhoid: 134, dysentery: 89, hepatitisA: 67, crypto: 45, rotavirus: 34 },
]

export function OutbreakTrendChart({ dateRange }: { dateRange: string }) {
  return (
    <ChartContainer
      config={{
        cholera: { label: "Cholera", color: "#ef4444" },
        typhoid: { label: "Typhoid", color: "#f97316" },
        dysentery: { label: "Dysentery", color: "#eab308" },
        hepatitisA: { label: "Hepatitis A", color: "#84cc16" },
        crypto: { label: "Cryptosporidium", color: "#06b6d4" },
        rotavirus: { label: "Rotavirus", color: "#8b5cf6" },
      }}
      className="h-[400px]"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={trendData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="date" tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Legend />
          <Line type="monotone" dataKey="cholera" stroke="#ef4444" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="typhoid" stroke="#f97316" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="dysentery" stroke="#eab308" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="hepatitisA" stroke="#84cc16" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="crypto" stroke="#06b6d4" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="rotavirus" stroke="#8b5cf6" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
