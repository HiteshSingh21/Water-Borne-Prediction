"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, TrendingUp, MapPin } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ProtectedLayout } from "@/components/protected-layout"
import { LocationAlerts } from "@/components/location-alerts"
import { DiseaseOverview } from "@/components/disease-overview"
import { AlertsPanel } from "@/components/alerts-panel"

export default function DashboardPage() {
  return (
    <ProtectedLayout>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Disease Monitoring Dashboard</h1>
          <p className="text-slate-400">Real-time outbreak detection and location-based alerts</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Alerts Summary */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    Active Alerts
                  </CardTitle>
                  <Badge variant="destructive">3 Critical</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <AlertsPanel />
              </CardContent>
            </Card>

            {/* Disease Overview */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  Disease Overview
                </CardTitle>
                <CardDescription>Current outbreak status across all diseases</CardDescription>
              </CardHeader>
              <CardContent>
                <DiseaseOverview />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Location-Based Alerts */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-green-400" />
                  Location Alerts
                </CardTitle>
                <CardDescription>Alerts by geographic area</CardDescription>
              </CardHeader>
              <CardContent>
                <LocationAlerts />
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/reports">View Reports</Link>
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/demo">View Demo</Link>
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/">Back to Home</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </ProtectedLayout>
  )
}
