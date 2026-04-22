"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"

const quickStats = [
  { title: "Tỉ lệ chuyển đổi", value: "5.1%", change: "+0.6%" },
  { title: "Click trung bình/ngày", value: "3,230", change: "+210" },
  { title: "Đơn hàng trung bình/ngày", value: "52", change: "+8" },
  { title: "Commission trung bình", value: "315,000₫", change: "+15,000₫" },
]

const recentActivity = [
  { title: "Đơn #52712 được ghi nhận", detail: "Emma Brown - chiến dịch Xmas", time: "5 phút trước" },
  { title: "Payout 8.500.000₫", detail: "Đã chuyển khoản cho John Smith", time: "1 giờ trước" },
  { title: "Click tăng đột biến", detail: "Chiến dịch TikTok tăng 24%", time: "8 giờ trước" },
  { title: "Voucher mới", detail: "Đã phát cho 42 affiliates", time: "Hôm qua" },
]

const campaigns = [
  { name: "Holiday 2024", clicks: 12450, orders: 510, payout: 152000000 },
  { name: "TikTok Live", clicks: 9850, orders: 362, payout: 98000000 },
  { name: "Summer Sale", clicks: 7580, orders: 280, payout: 74500000 },
]

export default function DashboardContent() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.title}</CardDescription>
              <CardTitle className="text-2xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-emerald-500">{stat.change} so với tuần trước</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Hoạt động gần đây</CardTitle>
            <CardDescription>Thông tin giúp bạn phản ứng nhanh</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={activity.title} className="flex items-center gap-4 border-b border-border pb-3 last:border-0">
                <div className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-500">
                  #{index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{activity.title}</p>
                  <p className="text-sm text-muted-foreground">{activity.detail}</p>
                </div>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Chiến dịch nổi bật</CardTitle>
            <CardDescription>Click, đơn hàng và payout</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {campaigns.map((campaign) => (
              <div key={campaign.name} className="rounded-xl border border-border/80 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-foreground">{campaign.name}</p>
                  <Badge variant="secondary">Live</Badge>
                </div>
                <div className="mt-3 grid gap-3 text-sm text-muted-foreground md:grid-cols-3">
                  <div>
                    <p className="text-xs uppercase tracking-widest">Clicks</p>
                    <p className="text-base font-semibold text-foreground">{campaign.clicks.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest">Orders</p>
                    <p className="text-base font-semibold text-foreground">{campaign.orders}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest">Payout</p>
                    <p className="text-base font-semibold text-foreground">
                      {campaign.payout.toLocaleString("vi-VN")}₫
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
