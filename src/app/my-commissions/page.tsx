"use client"

import { useEffect, useMemo, useState } from "react"
import { Header, Footer } from "@/components/layout"
import { getStoredSession } from "@/lib/auth"
import type { AuthSession } from "@/types"

interface CommissionRecord {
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

const STATUS_COLORS: Record<CommissionRecord["status"], string> = {
  pending: "text-yellow-300 bg-yellow-500/10 border-yellow-500/30",
  approved: "text-emerald-200 bg-emerald-500/10 border-emerald-500/30",
  paid: "text-blue-200 bg-blue-500/10 border-blue-500/30",
}

export default function MyCommissionsPage() {
  const [session, setSession] = useState<AuthSession | null>(null)
  const [commissions, setCommissions] = useState<CommissionRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setSession(getStoredSession())
  }, [])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/commissions")
        const data = await response.json()
        if (data.success) {
          setCommissions(data.data)
          setError(null)
        } else {
          setError(data.message || "Không thể tải dữ liệu hoa hồng")
        }
      } catch (err) {
        setError("Không thể tải dữ liệu hoa hồng")
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const userRef = session?.user?.id || session?.user?.email || ""
  const isAuthenticated = Boolean(session && userRef)

  const myCommissions = useMemo(() => {
    if (!userRef) return []
    return commissions.filter((record) => record.userRef === userRef)
  }, [commissions, userRef])

  const totals = useMemo(() => {
    return myCommissions.reduce(
      (acc, record) => {
        acc.total += record.payout
        if (record.status === "paid") acc.paid += record.payout
        return acc
      },
      { total: 0, paid: 0 },
    )
  }, [myCommissions])

  const formatCurrency = (value: number) =>
    value.toLocaleString("vi-VN", { style: "currency", currency: "VND", minimumFractionDigits: 0 })

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <div className="mx-auto max-w-6xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-rose-300">Hoa hồng của bạn</p>
          <h1 className="mt-3 text-3xl font-semibold">Affiliate Commissions</h1>
          <p className="mt-2 text-gray-400">
            Theo dõi số tiền đã kiếm được, trạng thái thanh toán và chiến dịch đang chạy.
          </p>
          {!isAuthenticated && (
            <p className="mt-4 text-sm text-yellow-300">
              Vui lòng đăng nhập để xem dữ liệu hoa hồng của bạn.
            </p>
          )}
          {error && <p className="mt-3 text-sm text-rose-300">{error}</p>}
        </div>

        {isAuthenticated && (
          <>
            <div className="mb-8 grid grid-cols-1 gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-gray-300 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-400">Tổng hoa hồng</p>
                <p className="mt-2 text-2xl font-semibold text-white">{formatCurrency(totals.total)}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gray-400">Đã thanh toán</p>
                <p className="mt-2 text-2xl font-semibold text-emerald-300">{formatCurrency(totals.paid)}</p>
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-16 text-gray-400">Đang tải...</div>
            ) : myCommissions.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-gray-300">
                Bạn chưa có hoa hồng nào. Hãy tạo link chiến dịch và bắt đầu quảng bá!
              </div>
            ) : (
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-xl">
                <div className="overflow-auto">
                  <table className="min-w-full text-sm text-gray-200">
                    <thead>
                      <tr className="bg-white/5 text-xs uppercase tracking-[0.3em] text-gray-400">
                        <th className="px-4 py-3 text-left">Campaign</th>
                        <th className="px-4 py-3 text-left">Tag</th>
                        <th className="px-4 py-3 text-left">Loại</th>
                        <th className="px-4 py-3 text-left">Số tiền</th>
                        <th className="px-4 py-3 text-left">Ngày tạo</th>
                        <th className="px-4 py-3 text-left">Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myCommissions.map((record) => (
                        <tr key={record.id} className="border-t border-white/10 transition hover:bg-white/5">
                          <td className="px-4 py-4 font-semibold text-white">
                            {record.campaignId}
                            {record.orderCode && (
                              <p className="text-xs text-gray-400">Order: {record.orderCode}</p>
                            )}
                          </td>
                          <td className="px-4 py-4">{record.sub || "-"}</td>
                          <td className="px-4 py-4">{record.type === "order" ? "Đơn hàng" : "Click"}</td>
                          <td className="px-4 py-4 font-semibold text-emerald-300">
                            {formatCurrency(record.payout)}
                          </td>
                          <td className="px-4 py-4 text-xs text-gray-400">
                            {new Date(record.createdAt).toLocaleString("vi-VN")}
                          </td>
                          <td className="px-4 py-4">
                            <span className={`rounded-full border px-3 py-1 text-xs font-medium ${STATUS_COLORS[record.status]}`}>
                              {STATUS_LABELS[record.status]}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <Footer />
    </div>
  )
}

