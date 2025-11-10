"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"
import { TrendVisualization } from "@/components/trend-visualization"
import { AnomalyDetection } from "@/components/anomaly-detection"
import { InteractiveForecast } from "@/components/interactive-forecast"
import { ComparisonAnalysis } from "@/components/comparison-analysis"

export default function DemoPage() {
  const [selectedDisease, setSelectedDisease] = useState("cholera")

  const diseases = [
    { id: "cholera", name: "Cholera", color: "#ef4444" },
    { id: "typhoid", name: "Typhoid", color: "#f97316" },
    { id: "dysentery", name: "Dysentery", color: "#eab308" },
    { id: "hepatitisA", name: "Hepatitis A", color: "#84cc16" },
    { id: "crypto", name: "Cryptosporidium", color: "#06b6d4" },
    { id: "rotavirus", name: "Rotavirus", color: "#8b5cf6" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 text-cyan-400 text-xl">◆</div>
            <span className="font-bold text-lg text-white">WaterBorne Spike Detector</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" asChild>
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Interactive Demo</h1>
          <p className="text-slate-400">Explore our spike detection and trend analysis capabilities</p>
        </div>

        {/* Disease Selection */}
        <Card className="bg-slate-900/50 border-slate-800 mb-8">
          <CardHeader>
            <CardTitle>Select Disease to Analyze</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {diseases.map((disease) => (
                <Button
                  key={disease.id}
                  variant={selectedDisease === disease.id ? "default" : "outline"}
                  onClick={() => setSelectedDisease(disease.id)}
                  className="gap-2"
                >
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: disease.color }} />
                  {disease.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tabs for Different Views */}
        <Tabs defaultValue="trends" className="mb-8">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 bg-slate-900/50">
            <TabsTrigger value="trends" className="gap-2">
              <span>📈</span>
              <span className="hidden sm:inline">Trends</span>
            </TabsTrigger>
            <TabsTrigger value="anomaly" className="gap-2">
              <span>📊</span>
              <span className="hidden sm:inline">Anomalies</span>
            </TabsTrigger>
            <TabsTrigger value="forecast" className="gap-2">
              <span>🔮</span>
              <span className="hidden sm:inline">Forecast</span>
            </TabsTrigger>
            <TabsTrigger value="comparison" className="gap-2">
              <span>🗺️</span>
              <span className="hidden sm:inline">Compare</span>
            </TabsTrigger>
          </TabsList>

          {/* Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle>Disease Trend Over 90 Days</CardTitle>
                <CardDescription>Daily case count visualization with statistical analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <TrendVisualization disease={selectedDisease} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Anomaly Tab */}
          <TabsContent value="anomaly" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle>Spike Detection & Anomaly Analysis</CardTitle>
                <CardDescription>Identifying unusual patterns and outbreak events</CardDescription>
              </CardHeader>
              <CardContent>
                <AnomalyDetection disease={selectedDisease} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Forecast Tab */}
          <TabsContent value="forecast" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle>15-Day Forecast & Prediction</CardTitle>
                <CardDescription>ML-powered predictions with confidence intervals</CardDescription>
              </CardHeader>
              <CardContent>
                <InteractiveForecast disease={selectedDisease} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Comparison Tab */}
          <TabsContent value="comparison" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle>Location Comparison</CardTitle>
                <CardDescription>Compare disease trends across different regions</CardDescription>
              </CardHeader>
              <CardContent>
                <ComparisonAnalysis disease={selectedDisease} />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg">Real-Time Detection</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-400">
              Identifies disease spikes and anomalies as they occur using advanced statistical methods and machine
              learning models.
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg">Predictive Analytics</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-400">
              Forecasts future outbreak trends with confidence intervals to help with resource planning and response
              preparation.
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg">Geographic Insights</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-400">
              Analyzes spatial patterns and location-based correlations to identify disease spread pathways and
              vulnerable regions.
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-cyan-950 to-blue-950 border-cyan-800">
            <CardHeader>
              <CardTitle className="text-2xl text-white">Ready to Monitor Your Region?</CardTitle>
              <CardDescription className="text-slate-300">
                Get started with real-time disease outbreak detection today
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-4 justify-center">
              <Button asChild>
                <Link href="/auth/signup">Sign Up Now</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/auth/login">Sign In</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
