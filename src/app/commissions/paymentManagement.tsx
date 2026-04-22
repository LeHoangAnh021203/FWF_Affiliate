"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { AlertCircle, CheckCircle, Clock, CreditCard, Send } from "lucide-react"

const pendingPayouts = [
  { id: 1, affiliate: "John Smith", amount: 4680000, status: "pending", daysAccumulated: 15 },
  { id: 2, affiliate: "Sarah Jones", amount: 3840000, status: "pending", daysAccumulated: 12 },
  { id: 3, affiliate: "Emma Brown", amount: 5610000, status: "pending", daysAccumulated: 20 },
  { id: 4, affiliate: "Mike Wilson", amount: 2850000, status: "on-hold", daysAccumulated: 8 },
]

const paymentHistory = [
  { id: 1, affiliate: "Alex Taylor", amount: 1860000, date: "2024-12-01", method: "Bank Transfer", status: "completed" },
  { id: 2, affiliate: "John Smith", amount: 3200000, date: "2024-11-20", method: "PayPal", status: "completed" },
  { id: 3, affiliate: "Sarah Jones", amount: 2900000, date: "2024-11-10", method: "Bank Transfer", status: "completed" },
  { id: 4, affiliate: "Emma Brown", amount: 4500000, date: "2024-10-28", method: "Bank Transfer", status: "completed" },
]

export default function PaymentManagement() {
  const [selectedPayout, setSelectedPayout] = useState<number | null>(null)
  const [method, setMethod] = useState("Bank Transfer")
  const [processing, setProcessing] = useState(false)

  const selectedRecord = useMemo(() => pendingPayouts.find((p) => p.id === selectedPayout), [selectedPayout])

  const handleProcess = () => {
    if (!selectedRecord) return
    setProcessing(true)
    setTimeout(() => {
      setProcessing(false)
      setSelectedPayout(null)
    }, 900)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Pending payouts</CardTitle>
              <CardDescription>Chọn affiliate để xử lý thanh toán</CardDescription>
            </div>
            <Button
              className="gap-2"
              disabled={!selectedRecord || processing}
              onClick={handleProcess}
              variant={selectedRecord ? "primary" : "outline"}
            >
              <Send className="h-4 w-4" />
              {processing ? "Đang xử lý..." : "Process payout"}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            {pendingPayouts.map((payout) => (
              <button
                key={payout.id}
                className={`flex flex-col gap-1 rounded-xl border px-4 py-3 text-left transition hover:bg-muted ${
                  payout.id === selectedPayout ? "border-orange-400 bg-orange-500/5" : "border-border"
                }`}
                onClick={() => setSelectedPayout(payout.id)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{payout.affiliate}</p>
                    <p className="text-xs text-muted-foreground">Tích lũy {payout.daysAccumulated} ngày</p>
                  </div>
                  <Badge variant={payout.status === "pending" ? "secondary" : "outline"}>{payout.status}</Badge>
                </div>
                <p className="text-lg font-bold text-orange-500">{payout.amount.toLocaleString("vi-VN")}₫</p>
              </button>
            ))}
          </div>

          {selectedRecord && (
            <div className="rounded-2xl border border-dashed border-orange-400/60 bg-orange-500/5 p-4">
              <p className="text-sm font-semibold text-orange-500">Thanh toán đang được chuẩn bị</p>
              <div className="mt-3 grid gap-3 text-sm text-muted-foreground md:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-widest">Affiliate</p>
                  <p className="text-base font-semibold text-foreground">{selectedRecord.affiliate}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest">Số tiền</p>
                  <p className="text-base font-semibold text-foreground">
                    {selectedRecord.amount.toLocaleString("vi-VN")}₫
                  </p>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest">Phương thức</label>
                  <select
                    className="mt-1 w-full rounded-lg border border-border bg-transparent px-3 py-2 text-foreground"
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                  >
                    <option className="text-foreground" value="Bank Transfer">
                      Bank Transfer
                    </option>
                    <option className="text-foreground" value="PayPal">
                      PayPal
                    </option>
                    <option className="text-foreground" value="Wise">
                      Wise Transfer
                    </option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending amount</CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {pendingPayouts
                .filter((p) => p.status === "pending")
                .reduce((sum, p) => sum + p.amount, 0)
                .toLocaleString("vi-VN")}
              ₫
            </div>
            <p className="text-xs text-muted-foreground">
              {pendingPayouts.filter((p) => p.status === "pending").length} affiliates
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On hold</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {pendingPayouts
                .filter((p) => p.status === "on-hold")
                .reduce((sum, p) => sum + p.amount, 0)
                .toLocaleString("vi-VN")}
              ₫
            </div>
            <p className="text-xs text-muted-foreground">Cần kiểm tra thủ công</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total paid</CardTitle>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {paymentHistory.reduce((sum, p) => sum + p.amount, 0).toLocaleString("vi-VN")}₫
            </div>
            <p className="text-xs text-muted-foreground">Tổng thanh toán đã hoàn tất</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lịch sử thanh toán</CardTitle>
          <CardDescription>Payout đã hoàn thành</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left font-medium text-foreground">Affiliate</th>
                  <th className="px-4 py-3 text-right font-medium text-foreground">Số tiền</th>
                  <th className="px-4 py-3 text-left font-medium text-foreground">Phương thức</th>
                  <th className="px-4 py-3 text-left font-medium text-foreground">Ngày</th>
                  <th className="px-4 py-3 text-center font-medium text-foreground">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {paymentHistory.map((payment) => (
                  <tr key={payment.id} className="border-b border-border hover:bg-muted/50">
                    <td className="px-4 py-3 font-semibold text-foreground">{payment.affiliate}</td>
                    <td className="px-4 py-3 text-right text-orange-500">
                      {payment.amount.toLocaleString("vi-VN")}₫
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4" />
                        {payment.method}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{payment.date}</td>
                    <td className="px-4 py-3 text-center">
                      <Badge variant="success">{payment.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
