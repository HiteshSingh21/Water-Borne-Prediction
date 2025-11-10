"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const locationData = [
  { location: "Region A", cases: 545, deaths: 12, recovered: 450 },
  { location: "Region B", cases: 389, deaths: 8, recovered: 320 },
  { location: "Region C", cases: 234, deaths: 3, recovered: 195 },
  { location: "Region D", cases: 156, deaths: 2, recovered: 135 },
  { location: "Region E", cases: 89, deaths: 1, recovered: 78 },
]

export function LocationComparisonChart({ dateRange }: { dateRange: string }) {
  return (
    <ChartContainer
      config={{
        cases: { label: "Cases", color: "#06b6d4" },
        deaths: { label: "Deaths", color: "#ef4444" },
        recovered: { label: "Recovered", color: "#84cc16" },
      }}
      className="h-[400px]"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={locationData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="location" angle={-45} textAnchor="end" height={80} tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Legend />
          <Bar dataKey="cases" fill="#06b6d4" radius={[8, 8, 0, 0]} />
          <Bar dataKey="deaths" fill="#ef4444" radius={[8, 8, 0, 0]} />
          <Bar dataKey="recovered" fill="#84cc16" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
