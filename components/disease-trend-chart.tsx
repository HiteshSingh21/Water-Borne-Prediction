"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const colors = {
  probability: "#06b6d4",
  trend: "#8b5cf6",
  cases: "#10b981",
}

export default function DiseaseTrendChart({ data }: { data: any[] }) {
  const sampleData =
    data.length > 0
      ? data
      : [
          { disease: "Cholera", probability: 0.75, diseaseSpikes: 5, totalCases: 234 },
          { disease: "Typhoid", probability: 0.62, diseaseSpikes: 3, totalCases: 187 },
          { disease: "Dysentery", probability: 0.58, diseaseSpikes: 4, totalCases: 156 },
          { disease: "Hepatitis A", probability: 0.45, diseaseSpikes: 2, totalCases: 89 },
          { disease: "Cryptosporidium", probability: 0.68, diseaseSpikes: 4, totalCases: 142 },
          { disease: "Rotavirus", probability: 0.52, diseaseSpikes: 3, totalCases: 98 },
        ]

  return (
    <Card className="bg-slate-900 border-slate-800">
      <CardHeader>
        <CardTitle>Disease Trend Analysis</CardTitle>
        <CardDescription>Probability trends with disease spike patterns and case counts</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {sampleData.map((item, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-white">{item.disease}</span>
                <div className="flex gap-4 text-sm">
                  <span className="text-cyan-400">Prob: {(item.probability * 100).toFixed(0)}%</span>
                  <span className="text-purple-400">Spikes: {item.diseaseSpikes}</span>
                  <span className="text-green-400">Cases: {item.totalCases}</span>
                </div>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full"
                  style={{ width: `${item.probability * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
