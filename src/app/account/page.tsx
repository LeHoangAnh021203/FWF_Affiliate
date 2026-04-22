"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { getStoredSession } from "@/lib/auth"
import { Header, Footer } from "@/components/layout"
import type { AuthSession } from "@/types"

const tierStyleMap: Record<
  string,
  { text: string; border: string; bg: string }
> = {
  đồng: {
    text: "text-amber-600",
    border: "border-amber-600/60",
    bg: "bg-amber-600/20",
  },
  bạc: {
    text: "text-slate-200",
    border: "border-slate-200/60",
    bg: "bg-slate-200/20",
  },
  vàng: {
    text: "text-yellow-300",
    border: "border-yellow-300/60",
    bg: "bg-yellow-300/20",
  },
  default: {
    text: "text-white/70",
    border: "border-white/20",
    bg: "bg-white/10",
  },
}

export default function AccountPage() {
  const [session, setSession] = useState<AuthSession | null>(null)
  const router = useRouter()

  useEffect(() => {
    const storedSession = getStoredSession()
    if (!storedSession) {
      router.push("/")
      return
    }
    setSession(storedSession)
  }, [router])

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="text-center">
          <p className="text-lg">Đang tải...</p>
        </div>
      </div>
    )
  }

  const user = session.user
  const tierKey = user.tier?.toLowerCase() || "default"
  const tierStyles = tierStyleMap[tierKey] || tierStyleMap.default

  return (
    <div className="relative min-h-screen bg-black text-white">
      <Header />

      <div className="mx-auto max-w-4xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Thông tin tài khoản</h1>
          <p className="mt-2 text-gray-400">Xem và quản lý thông tin tài khoản của bạn</p>
        </div>

        <div className="space-y-6">
          {/* Profile Card */}
          <div className="rounded-lg border border-white/20 bg-white/5 p-6">
            <div className="flex items-center gap-6">
              <div
                className={`flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border ${tierStyles.border} ${tierStyles.bg}`}
              >
                <Image
                  src={user.avatar || "/logo.png"}
                  alt={`${user.name} avatar`}
                  width={96}
                  height={96}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-white">{user.name}</h2>
                <p className="mt-1 text-gray-400">{user.email}</p>
                {user.tier && (
                  <div className="mt-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-4 py-1 text-sm font-medium ${tierStyles.border} ${tierStyles.bg} ${tierStyles.text}`}
                    >
                      Cấp bậc: {user.tier}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div className="rounded-lg border border-white/20 bg-white/5 p-6">
            <h3 className="mb-4 text-lg font-semibold text-white">Chi tiết tài khoản</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-sm text-gray-400">Tên đầy đủ</span>
                <span className="text-white">{user.name}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-sm text-gray-400">Email</span>
                <span className="text-white">{user.email}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-sm text-gray-400">Cấp bậc</span>
                <span className={`font-medium ${tierStyles.text}`}>
                  {user.tier || "Chưa có"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Ngày tham gia</span>
                <span className="text-white">
                  {new Date(user.createdAt).toLocaleDateString("vi-VN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="rounded-lg border border-white/20 bg-white/5 p-6">
            <h3 className="mb-4 text-lg font-semibold text-white">Hành động</h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => router.push("/home")}
                className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Về trang chủ
              </button>
              <button
                onClick={() => router.push("/feature")}
                className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Xem chiến dịch
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

