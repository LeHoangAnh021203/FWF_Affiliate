"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { ArrowDownLeft, ArrowUpRight, BarChart3, DollarSign, RefreshCcw, TrendingUp, Users } from "lucide-react"
import { Header, Footer } from "@/components/layout"

type CommissionRecord = {
  id: string
  userRef: string
  campaignId: string
  sub?: string
  type: "click" | "order"
  payout: number
  status: "pending" | "approved" | "paid"
  createdAt: string
  orderCode?: string
}

const STATUS_LABELS: Record<CommissionRecord["status"], string> = {
  pending: "Chờ duyệt",
  approved: "Đã duyệt",
  paid: "Đã thanh toán",
}

const STATUS_TONES: Record<CommissionRecord["status"], string> = {
  pending: "border-yellow-500/30 text-yellow-200 bg-yellow-500/10",
  approved: "border-emerald-500/30 text-emerald-200 bg-emerald-500/10",
  paid: "border-blue-500/30 text-blue-200 bg-blue-500/10",
}

export default function CommissionsPage() {
  const [commissions, setCommissions] = useState<CommissionRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const fetchData = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/commissions")
      const data = await response.json()
      if (!data.success) {
        throw new Error(data.message || "Không thể tải dữ liệu hoa hồng")
      }
      setCommissions(data.data)
      setError(null)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const metrics = useMemo(() => {
    const totalPayout = commissions.reduce((sum, record) => sum + record.payout, 0)
    const totalClicks = commissions.filter((record) => record.type === "click").length
    const totalOrders = commissions.filter((record) => record.type === "order").length
    const uniqueAffiliates = new Set(commissions.map((record) => record.userRef)).size
    return { totalPayout, totalClicks, totalOrders, uniqueAffiliates }
  }, [commissions])

  const campaignSummary = useMemo(() => {
    const snapshot = new Map<string, { payout: number; clicks: number; orders: number }>()
    commissions.forEach((record) => {
      const current = snapshot.get(record.campaignId) || { payout: 0, clicks: 0, orders: 0 }
      current.payout += record.payout
      if (record.type === "click") current.clicks += 1
      if (record.type === "order") current.orders += 1
      snapshot.set(record.campaignId, current)
    })
    return Array.from(snapshot.entries()).map(([campaign, summary]) => ({ campaign, ...summary }))
  }, [commissions])

  const formatCurrency = (value: number) =>
    value.toLocaleString("vi-VN", { style: "currency", currency: "VND", minimumFractionDigits: 0 })

  const updateStatus = async (record: CommissionRecord, status: CommissionRecord["status"]) => {
    setUpdatingId(record.id)
    try {
      const response = await fetch("/api/commissions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: record.id, status }),
      })
      const data = await response.json()
      if (!data.success) {
        throw new Error(data.message || "Không thể cập nhật trạng thái")
      }
      setCommissions((prev) => prev.map((item) => (item.id === record.id ? data.data : item)))
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div>
      <Header />
      </div>
      <header className="mt-24 border-b border-border bg-card/40 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-orange-400">Quản lý hoa hồng</p>
            <h1 className="mt-1 text-3xl font-semibold">Affiliate Commission Manager</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Dữ liệu đồng bộ từ <code>data/commissions.json</code>.
            </p>
          </div>
          <Button variant="outline" className="gap-2" onClick={fetchData} disabled={loading}>
            <RefreshCcw className="h-4 w-4" />
            Làm mới
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
        <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tổng hoa hồng</CardTitle>
              <DollarSign className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(metrics.totalPayout)}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tổng click</CardTitle>
              <BarChart3 className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.totalClicks}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Đơn hàng hoàn tất</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.totalOrders}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Affiliates hoạt động</CardTitle>
              <Users className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metrics.uniqueAffiliates}</div>
            </CardContent>
          </Card>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-16 text-muted-foreground">Đang đồng bộ dữ liệu…</div>
        ) : commissions.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-card/20 p-8 text-center text-muted-foreground">
            Chưa có dữ liệu hoa hồng nào.
          </div>
        ) : (
          <>
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Tổng quan chiến dịch</CardTitle>
                <p className="text-sm text-muted-foreground">Theo dõi payout, click và đơn hàng của từng campaign.</p>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 md:grid-cols-2">
                  {campaignSummary.map((item) => (
                    <div key={item.campaign} className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">Chiến dịch</p>
                      <p className="text-lg font-semibold">{item.campaign}</p>
                      <p className="text-xs text-muted-foreground">
                        Clicks: {item.clicks} · Orders: {item.orders}
                      </p>
                      <p className="mt-2 text-lg font-semibold text-orange-400">{formatCurrency(item.payout)}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Bảng hoa hồng</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Danh sách được lấy trực tiếp từ file dữ liệu và có thể cập nhật trạng thái ngay tại đây.
                </p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs uppercase tracking-widest text-muted-foreground">
                        <th className="px-3 py-3 text-left">ID</th>
                        <th className="px-3 py-3 text-left">User</th>
                        <th className="px-3 py-3 text-left">Campaign</th>
                        <th className="px-3 py-3 text-left">Loại</th>
                        <th className="px-3 py-3 text-left">Payout</th>
                        <th className="px-3 py-3 text-left">Ngày tạo</th>
                        <th className="px-3 py-3 text-left">Trạng thái</th>
                        <th className="px-3 py-3 text-left">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody>
                      {commissions
                        .slice()
                        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                        .map((record) => (
                          <tr key={record.id} className="border-b border-white/5">
                            <td className="px-3 py-4 font-semibold text-foreground">#{record.id}</td>
                            <td className="px-3 py-4">
                              <p className="font-medium text-foreground">{record.userRef}</p>
                              {record.orderCode && <p className="text-xs text-muted-foreground">Order: {record.orderCode}</p>}
                            </td>
                            <td className="px-3 py-4">
                              <p className="font-medium">{record.campaignId}</p>
                              {record.sub && <p className="text-xs text-muted-foreground">Tag: {record.sub}</p>}
                            </td>
                            <td className="px-3 py-4 capitalize">{record.type === "order" ? "Đơn hàng" : "Click"}</td>
                            <td className="px-3 py-4 font-semibold text-orange-300">
                              {record.payout > 0 ? formatCurrency(record.payout) : "—"}
                            </td>
                            <td className="px-3 py-4 text-xs text-muted-foreground">
                              {new Date(record.createdAt).toLocaleString("vi-VN")}
                            </td>
                            <td className="px-3 py-4">
                              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${STATUS_TONES[record.status]}`}>
                                {STATUS_LABELS[record.status]}
                              </span>
                            </td>
                            <td className="px-3 py-4">
                              <div className="flex flex-col gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  disabled={updatingId === record.id || record.status !== "pending"}
                                  onClick={() => updateStatus(record, "approved")}
                                >
                                  Duyệt
                                </Button>
                                <Button
                                  size="sm"
                                  disabled={
                                    updatingId === record.id || record.status === "paid" || record.status === "pending"
                                  }
                                  onClick={() => updateStatus(record, "paid")}
                                >
                                  Thanh toán
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}
