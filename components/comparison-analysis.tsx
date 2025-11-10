"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const comparisonData = [
  { region: "Region A", currentCases: 156, previousMonth: 120, changePercent: 30 },
  { region: "Region B", currentCases: 89, previousMonth: 95, changePercent: -6 },
  { region: "Region C", currentCases: 67, previousMonth: 78, changePercent: -14 },
  { region: "Region D", currentCases: 45, previousMonth: 52, changePercent: -13 },
  { region: "Region E", currentCases: 23, previousMonth: 28, changePercent: -18 },
]

export function ComparisonAnalysis({ disease }: { disease: string }) {
  return (
    <div className="space-y-6">
      <ChartContainer
        config={{
          currentCases: { label: "Current", color: "#06b6d4" },
          previousMonth: { label: "Previous Month", color: "#475569" },
        }}
        className="h-[350px]"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={comparisonData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="region" angle={-45} textAnchor="end" height={80} tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Legend />
            <Bar dataKey="currentCases" fill="#06b6d4" radius={[8, 8, 0, 0]} />
            <Bar dataKey="previousMonth" fill="#475569" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {comparisonData.map((region) => (
          <div key={region.region} className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-slate-200">{region.region}</h4>
              <span className={`text-sm font-medium ${region.changePercent > 0 ? "text-red-400" : "text-green-400"}`}>
                {region.changePercent > 0 ? "+" : ""}
                {region.changePercent}%
              </span>
            </div>
            <div className="space-y-1 text-sm text-slate-400">
              <p>
                Current: <span className="text-slate-200 font-medium">{region.currentCases} cases</span>
              </p>
              <p>
                Previous Month: <span className="text-slate-200 font-medium">{region.previousMonth} cases</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
