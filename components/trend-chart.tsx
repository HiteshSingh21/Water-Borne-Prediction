"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Button } from "@/components/ui/button"

const colors = {
  cholera: "#ef4444",
  typhoid: "#f97316",
  dysentery: "#eab308",
  hepatitisA: "#84cc16",
  cryptosporidium: "#06b6d4",
  rotavirus: "#8b5cf6",
}

export default function DemoTrendChart() {
  const [data, setData] = useState<any[]>([])
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    generateDemoData()
  }, [])

  const generateDemoData = () => {
    const newData = Array.from({ length: 30 }, (_, i) => ({
      date: `Day ${i + 1}`,
      cholera: Math.floor(Math.random() * 80) + 20,
      typhoid: Math.floor(Math.random() * 60) + 15,
      dysentery: Math.floor(Math.random() * 70) + 10,
      hepatitisA: Math.floor(Math.random() * 40) + 5,
      cryptosporidium: Math.floor(Math.random() * 50) + 10,
      rotavirus: Math.floor(Math.random() * 45) + 8,
    }))
    setData(newData)
  }

  const handleUpdateData = () => {
    setAnimating(true)
    generateDemoData()
    setTimeout(() => setAnimating(false), 500)
  }

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Real-Time Trend Visualization</CardTitle>
          <CardDescription>Watch disease trends update in real-time</CardDescription>
        </div>
        <Button onClick={handleUpdateData} disabled={animating} size="sm">
          Update Data
        </Button>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="date" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569", borderRadius: "8px" }} />
            <Legend />
            <Line type="monotone" dataKey="cholera" stroke={colors.cholera} isAnimationActive={animating} />
            <Line type="monotone" dataKey="typhoid" stroke={colors.typhoid} isAnimationActive={animating} />
            <Line type="monotone" dataKey="dysentery" stroke={colors.dysentery} isAnimationActive={animating} />
            <Line type="monotone" dataKey="hepatitisA" stroke={colors.hepatitisA} isAnimationActive={animating} />
            <Line
              type="monotone"
              dataKey="cryptosporidium"
              stroke={colors.cryptosporidium}
              isAnimationActive={animating}
            />
            <Line type="monotone" dataKey="rotavirus" stroke={colors.rotavirus} isAnimationActive={animating} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
