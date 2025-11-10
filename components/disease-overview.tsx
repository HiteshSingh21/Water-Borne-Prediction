"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const diseaseData = [
  {
    name: "Cholera",
    cases: 156,
    trend: "+12%",
    color: "#ef4444",
  },
  {
    name: "Typhoid",
    cases: 134,
    trend: "+8%",
    color: "#f97316",
  },
  {
    name: "Dysentery",
    cases: 89,
    trend: "-2%",
    color: "#eab308",
  },
  {
    name: "Hepatitis A",
    cases: 67,
    trend: "+5%",
    color: "#84cc16",
  },
  {
    name: "Cryptosporidium",
    cases: 45,
    trend: "-5%",
    color: "#06b6d4",
  },
  {
    name: "Rotavirus",
    cases: 34,
    trend: "+3%",
    color: "#8b5cf6",
  },
]

export function DiseaseOverview() {
  return (
    <div className="w-full">
      <ChartContainer
        config={{
          cases: {
            label: "Cases",
            color: "#06b6d4",
          },
        }}
        className="h-[300px]"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={diseaseData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="cases" fill="#06b6d4" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>

      {/* Disease Details Table */}
      <div className="mt-6 space-y-2">
        <div className="grid grid-cols-3 gap-4 text-xs text-slate-400 pb-2 border-b border-slate-700">
          <div>Disease</div>
          <div className="text-right">Cases</div>
          <div className="text-right">Trend</div>
        </div>
        {diseaseData.map((disease) => (
          <div key={disease.name} className="grid grid-cols-3 gap-4 py-2 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: disease.color }} />
              {disease.name}
            </div>
            <div className="text-right text-slate-200">{disease.cases}</div>
            <div className="text-right text-slate-400">{disease.trend}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
