"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, AlertTriangle, Users, Activity } from "lucide-react"

const summaryStats = [
  {
    label: "Total Cases",
    value: "1,413",
    change: "+8%",
    icon: Users,
    color: "text-cyan-400",
  },
  {
    label: "Active Outbreaks",
    value: "6",
    change: "+2",
    icon: AlertTriangle,
    color: "text-red-400",
  },
  {
    label: "Affected Regions",
    value: "5",
    change: "Stable",
    icon: Activity,
    color: "text-green-400",
  },
  {
    label: "Recovery Rate",
    value: "78%",
    change: "+3%",
    icon: TrendingUp,
    color: "text-green-400",
  },
]

export function ReportSummary({ dateRange }: { dateRange: string }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {summaryStats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <Icon className={`w-6 h-6 ${stat.color}`} />
                <span className="text-xs text-slate-400">{stat.change}</span>
              </div>
              <p className="text-sm text-slate-400 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-200">{stat.value}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
