"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Simulated trend data for 90 days
const generateTrendData = (disease: string) => {
  const data = []
  let baseValue = 50
  for (let i = 0; i < 90; i++) {
    const noise = Math.random() * 20 - 10
    const trend = i > 45 ? (i - 45) * 0.8 : 0
    baseValue = Math.max(baseValue + noise + trend, 20)
    data.push({
      day: i + 1,
      cases: Math.round(baseValue),
      movingAvg: Math.round(baseValue),
    })
  }
  return data
}

const colors: Record<string, string> = {
  cholera: "#ef4444",
  typhoid: "#f97316",
  dysentery: "#eab308",
  hepatitisA: "#84cc16",
  crypto: "#06b6d4",
  rotavirus: "#8b5cf6",
}

export function TrendVisualization({ disease }: { disease: string }) {
  const data = generateTrendData(disease)
  const color = colors[disease] || "#06b6d4"

  return (
    <ChartContainer
      config={{
        cases: { label: "Daily Cases", color: color },
        movingAvg: { label: "7-Day Average", color: "rgba(94, 109, 255, 0.5)" },
      }}
      className="h-[400px]"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            dataKey="day"
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            label={{ value: "Days", position: "insideBottomRight", offset: -5 }}
          />
          <YAxis
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            label={{ value: "Cases", angle: -90, position: "insideLeft" }}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ReferenceLine
            y={60}
            stroke="#334155"
            strokeDasharray="5 5"
            label={{ value: "Alert Threshold", fill: "#94a3b8" }}
          />
          <Line type="monotone" dataKey="cases" stroke={color} strokeWidth={2} dot={false} />
          <Line
            type="monotone"
            dataKey="movingAvg"
            stroke="rgba(94, 109, 255, 0.5)"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
