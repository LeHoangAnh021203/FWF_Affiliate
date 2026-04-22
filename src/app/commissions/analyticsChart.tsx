"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card"

const linePoints = [62, 74, 58, 83, 71, 89, 77]
const sourceChannels = [
  { label: "Social", percent: 45 },
  { label: "Email", percent: 30 },
  { label: "Influencer", percent: 15 },
  { label: "Paid Ads", percent: 10 },
]

const conversionBreakdown = [
  { label: "Landing clicks", value: 24580 },
  { label: "Add to cart", value: 5420 },
  { label: "Completed order", value: 1248 },
]

const polyline = (() => {
  const max = Math.max(...linePoints)
  const min = Math.min(...linePoints)
  const range = max - min || 1
  return linePoints
    .map((value, index) => {
      const x = (index / (linePoints.length - 1)) * 100
      const normalized = ((value - min) / range) * 80 + 10
      const y = 100 - normalized
      return `${x},${y}`
    })
    .join(" ")
})()

export default function AnalyticsChart() {
  return (
    <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
      <Card>
        <CardHeader>
          <CardTitle>Traffic & Conversion</CardTitle>
          <CardDescription>Biểu đồ hiệu suất 7 ngày gần nhất</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative h-64 rounded-xl bg-gradient-to-b from-orange-500/10 to-transparent p-4">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
              <polyline
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth={1.8}
                points={polyline}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fb923c" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-x-6 bottom-4 flex items-center justify-between text-xs text-muted-foreground">
              {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {conversionBreakdown.map((item) => (
              <div key={item.label}>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{item.label}</p>
                <p className="text-xl font-semibold text-foreground">{item.value.toLocaleString("vi-VN")}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Kênh hiệu quả</CardTitle>
          <CardDescription>Tỉ lệ đóng góp traffic</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {sourceChannels.map((channel) => (
            <div key={channel.label}>
              <div className="mb-1 flex items-center justify-between text-sm font-medium text-foreground">
                <span>{channel.label}</span>
                <span>{channel.percent}%</span>
              </div>
              <div className="h-2 rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-orange-500 transition-all"
                  style={{ width: `${channel.percent}%` }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
