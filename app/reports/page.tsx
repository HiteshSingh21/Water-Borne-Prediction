"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Calendar } from "lucide-react"
import Link from "next/link"
import { ProtectedLayout } from "@/components/protected-layout"
import { OutbreakTrendChart } from "@/components/outbreak-trend-chart"
import { LocationComparisonChart } from "@/components/location-comparison-chart"
import { DiseaseSpreadMap } from "@/components/disease-spread-map"
import { ReportSummary } from "@/components/report-summary"
import { CSVUpload } from "@/components/csv-upload"

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState("30days")

  return (
    <ProtectedLayout>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-white">Outbreak Reports</h1>
              <p className="text-slate-400">Comprehensive analysis and trends of waterborne disease outbreaks</p>
            </div>
            <Button className="gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>

          {/* Date Range Filter */}
          <div className="flex gap-2 mt-4 flex-wrap">
            {["7days", "30days", "90days", "1year"].map((range) => (
              <Button
                key={range}
                variant={dateRange === range ? "default" : "outline"}
                size="sm"
                onClick={() => setDateRange(range)}
                className="gap-2"
              >
                <Calendar className="w-4 h-4" />
                {range === "7days"
                  ? "Last 7 Days"
                  : range === "30days"
                    ? "Last 30 Days"
                    : range === "90days"
                      ? "Last 90 Days"
                      : "Last Year"}
              </Button>
            ))}
          </div>
        </div>

        {/* CSV Upload Section */}
        <div className="mb-8">
          <CSVUpload />
        </div>

        {/* Report Summary */}
        <div className="mb-8">
          <ReportSummary dateRange={dateRange} />
        </div>

        {/* Main Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Outbreak Trend Chart */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle>Outbreak Trends Over Time</CardTitle>
              <CardDescription>Disease case progression for the selected period</CardDescription>
            </CardHeader>
            <CardContent>
              <OutbreakTrendChart dateRange={dateRange} />
            </CardContent>
          </Card>

          {/* Location Comparison */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle>Cases by Location</CardTitle>
              <CardDescription>Comparative analysis across monitored regions</CardDescription>
            </CardHeader>
            <CardContent>
              <LocationComparisonChart dateRange={dateRange} />
            </CardContent>
          </Card>
        </div>

        {/* Disease Spread Visualization */}
        <Card className="bg-slate-900/50 border-slate-800 mb-8">
          <CardHeader>
            <CardTitle>Geographic Disease Spread</CardTitle>
            <CardDescription>Visual representation of outbreak distribution by location</CardDescription>
          </CardHeader>
          <CardContent>
            <DiseaseSpreadMap dateRange={dateRange} />
          </CardContent>
        </Card>

        {/* Quick Links */}
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/dashboard">Back to Dashboard</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/demo">View Demo</Link>
          </Button>
        </div>
      </main>
    </ProtectedLayout>
  )
}
