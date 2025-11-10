"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Upload, CheckCircle, Loader } from "lucide-react"

interface AnalysisResult {
  status: string
  message: string
  recordsProcessed: number
  diseasesDetected: string[]
  anomaliesFound: number
  data?: any
}

export function CSVUpload() {
  const [file, setFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (!selectedFile.name.endsWith(".csv")) {
        setError("Please upload a CSV file")
        setFile(null)
        return
      }
      setFile(selectedFile)
      setError(null)
      setResult(null)
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const token = localStorage.getItem("authToken")
      const response = await fetch("/api/upload/analyze-csv", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Upload failed")
      }

      const data: AnalysisResult = await response.json()
      setResult(data)
      setFile(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="bg-slate-900/50 border-slate-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="w-5 h-5 text-purple-400" />
          Upload CSV Data
        </CardTitle>
        <CardDescription>Upload your disease data CSV file for ML analysis</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* File Input */}
        <div className="border-2 border-dashed border-slate-700 rounded-lg p-6 hover:border-slate-600 transition">
          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            disabled={isLoading}
            className="hidden"
            id="csv-input"
          />
          <label htmlFor="csv-input" className="cursor-pointer block text-center">
            <div className="text-slate-300">
              <p className="font-medium mb-1">{file ? file.name : "Click to select CSV file or drag and drop"}</p>
              <p className="text-sm text-slate-500">{file ? "File selected" : "Supported format: CSV"}</p>
            </div>
          </label>
        </div>

        {/* Upload Button */}
        <Button
          onClick={handleUpload}
          disabled={!file || isLoading}
          className="w-full gap-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
        >
          {isLoading ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" />
              Upload & Analyze
            </>
          )}
        </Button>

        {/* Error Alert */}
        {error && (
          <Alert className="bg-red-900/20 border-red-700">
            <AlertCircle className="h-4 w-4 text-red-400" />
            <AlertDescription className="text-red-300">{error}</AlertDescription>
          </Alert>
        )}

        {/* Success Result */}
        {result && (
          <div className="space-y-3 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-green-300 font-medium">{result.message}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-slate-400">Records Processed</p>
                <p className="text-white font-semibold">{result.recordsProcessed}</p>
              </div>
              <div>
                <p className="text-slate-400">Anomalies Found</p>
                <p className="text-orange-300 font-semibold">{result.anomaliesFound}</p>
              </div>
            </div>

            {result.diseasesDetected && result.diseasesDetected.length > 0 && (
              <div>
                <p className="text-slate-400 text-sm mb-2">Diseases Detected</p>
                <div className="flex flex-wrap gap-2">
                  {result.diseasesDetected.map((disease) => (
                    <Badge key={disease} variant="secondary" className="bg-cyan-900/40 text-cyan-300 border-cyan-700">
                      {disease}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {result.data && (
              <div className="mt-4 pt-3 border-t border-slate-700">
                <p className="text-slate-300 text-sm mb-2 font-medium">Analysis Data Available</p>
                <p className="text-slate-400 text-xs">
                  Data has been processed and stored. View in reports and dashboard.
                </p>
              </div>
            )}
          </div>
        )}

        {/* CSV Format Guide */}
        <div className="p-3 bg-slate-800/30 rounded-lg border border-slate-700">
          <p className="text-slate-300 text-sm font-medium mb-2">Expected CSV Format</p>
          <p className="text-slate-400 text-xs font-mono">
            date, disease, location, totalCases, newCases, latitude, longitude
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
