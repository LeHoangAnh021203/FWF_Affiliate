"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { MoreHorizontal } from "lucide-react"

const AFFILIATES = [
  { id: "aff_001", name: "John Smith", email: "john@example.com", clicks: 2480, orders: 156, commission: 46800000, status: "active" },
  { id: "aff_002", name: "Sarah Jones", email: "sarah@example.com", clicks: 1890, orders: 128, commission: 38400000, status: "active" },
  { id: "aff_003", name: "Mike Wilson", email: "mike@example.com", clicks: 1420, orders: 95, commission: 28500000, status: "paused" },
  { id: "aff_004", name: "Emma Brown", email: "emma@example.com", clicks: 3200, orders: 187, commission: 56100000, status: "active" },
  { id: "aff_005", name: "Alex Taylor", email: "alex@example.com", clicks: 980, orders: 62, commission: 18600000, status: "pending" },
]

const statusVariant = (status: string) => {
  if (status === "active") return "success"
  if (status === "pending") return "warning"
  return "outline"
}

export default function AffiliatesTable() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle>Danh sách Affiliate</CardTitle>
          <CardDescription>Theo dõi hiệu suất của từng đối tác</CardDescription>
        </div>
        <Button size="sm" variant="outline" className="text-sm">
          Xuất file
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-muted-foreground">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-widest text-foreground/70">
                <th className="px-4 py-3 text-left font-medium">Affiliate</th>
                <th className="px-4 py-3 text-left font-medium">Email</th>
                <th className="px-4 py-3 text-right font-medium">Clicks</th>
                <th className="px-4 py-3 text-right font-medium">Orders</th>
                <th className="px-4 py-3 text-right font-medium">Commission</th>
                <th className="px-4 py-3 text-center font-medium">Status</th>
                <th className="px-4 py-3 text-center font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {AFFILIATES.map((item) => (
                <tr key={item.id} className="border-b border-border/60 text-foreground hover:bg-muted/40">
                  <td className="px-4 py-4 text-sm font-semibold text-foreground">{item.name}</td>
                  <td className="px-4 py-4 text-xs">{item.email}</td>
                  <td className="px-4 py-4 text-right font-semibold">{item.clicks.toLocaleString()}</td>
                  <td className="px-4 py-4 text-right font-semibold">{item.orders}</td>
                  <td className="px-4 py-4 text-right font-semibold text-orange-500">
                    {item.commission.toLocaleString("vi-VN")}₫
                  </td>
                  <td className="px-4 py-4 text-center">
                    <Badge variant={statusVariant(item.status)}>{item.status}</Badge>
                  </td>
                  <td className="px-4 py-4 text-center">
                    <Button variant="ghost" size="sm" aria-label={`Actions for ${item.name}`}>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
