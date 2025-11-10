"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, TrendingUp, MapPin, Activity } from "lucide-react"

export default function LandingPage() {
  const router = useRouter()
  // Always show Sign In/Sign Up for development
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    if (token) {
      setIsAuthenticated(true)
    } else {
      setIsAuthenticated(false)
    }
  }, [])

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.push("/dashboard")
    } else {
      router.push("/auth/login")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-cyan-400" />
            <span className="font-bold text-lg text-white">WaterBorne Spike Detector</span>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Button variant="outline" size="sm" asChild className="border-slate-600 text-slate-300 hover:bg-slate-800">
                  <Link href="/dashboard">Dashboard</Link>
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild className="text-slate-300 hover:bg-slate-800 hover:text-white">
                  <Link href="/auth/login">Sign In</Link>
                </Button>
                <Button size="sm" asChild className="bg-cyan-600 hover:bg-cyan-700 text-white">
                  <Link href="/auth/signup">Sign Up</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="space-y-6">
          <Badge variant="secondary" className="mx-auto">
            Real-Time Disease Outbreak Detection
          </Badge>
          <h1 className="text-5xl sm:text-6xl font-bold text-white text-balance">
            Monitor Waterborne Disease{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Outbreaks</span>{" "}
            in Real-Time
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto text-balance">
            Track disease trends across multiple locations, detect anomalies instantly, and respond to outbreaks with
            location-based intelligence powered by advanced ML models.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button size="lg" onClick={handleGetStarted} className="gap-2 bg-cyan-600 hover:bg-cyan-700 text-white">
              <TrendingUp className="w-4 h-4" />
              Get Started Now
            </Button>
            <Button size="lg" variant="outline" asChild className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white">
              <Link href="/demo">View Demo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <AlertTriangle className="w-8 h-8 text-red-400 mb-2" />
              <CardTitle>Outbreak Detection</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-400">
              Detect serious anomalies and outbreak patterns across all diseases simultaneously with location-based
              analysis.
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <MapPin className="w-8 h-8 text-green-400 mb-2" />
              <CardTitle>Geospatial Analytics</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-400">
              Track disease spread by location with multi-point disease trend visualization and case analytics.
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <Activity className="w-8 h-8 text-blue-400 mb-2" />
              <CardTitle>Real-Time Monitoring</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-400">
              Monitor disease trends with probability analysis, spike detection, and instant alerts for critical
              situations.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <Card className="bg-gradient-to-r from-cyan-950 to-blue-950 border-cyan-800">
          <CardHeader>
            <CardTitle className="text-3xl text-white">Ready to Monitor Disease Outbreaks?</CardTitle>
            <CardDescription className="text-lg text-slate-300">
              Join healthcare organizations using advanced detection systems.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="lg" onClick={handleGetStarted} className="bg-cyan-600 hover:bg-cyan-700 text-white">
              Start Monitoring Now
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
