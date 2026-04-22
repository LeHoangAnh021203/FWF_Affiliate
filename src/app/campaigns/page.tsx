"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Header, Footer } from "@/components/layout"
import { getStoredSession } from "@/lib/auth"
import type { AuthSession } from "@/types"

interface Campaign {
  id: string
  name: string
  description: string
  baseUrl: string
  payout: string
  assets: string[]
}

const CAMPAIGNS: Campaign[] = [
  {
    id: "fwf-classic",
    name: "Face Wash Fox Classic",
    description: "Sản phẩm rửa mặt chủ lực giúp làm sạch sâu và giữ ẩm suốt 24 giờ.",
    baseUrl: "https://event.facewashfox.com/",
    payout: "20% hoa hồng / đơn",
    assets: ["Hình ảnh sản phẩm", "Video review 30s", "Kịch bản TikTok"],
  },
  {
    id: "fwf-foam",
    name: "Face Wash Fox Bọt Tươi",
    description: "Công nghệ bọt siêu mịn cho cảm giác thư giãn tức thì, phù hợp mọi loại da.",
    baseUrl: "https://facewashfox.com/products/foam",
    payout: "25% hoa hồng / đơn",
    assets: ["Ảnh lifestyle", "Landing page", "Script Livestream"],
  },
  {
    id: "fwf-bundle",
    name: "Combo Face Wash Fox Premium",
    description: "Combo 3 bước chăm sóc da độc quyền dành cho khách hàng thân thiết.",
    baseUrl: "https://facewashfox.com/products/premium-bundle",
    payout: "30% hoa hồng / combo",
    assets: ["Ảnh combo", "Email template", "Bộ story IG"],
  },
]

export default function CampaignsPage() {
  const [session, setSession] = useState<AuthSession | null>(null)
  const [generatedLinks, setGeneratedLinks] = useState<Record<string, string>>({})
  const [customTags, setCustomTags] = useState<Record<string, string>>({})
  const [feedback, setFeedback] = useState<string | null>(null)

  useEffect(() => {
    setSession(getStoredSession())
  }, [])

  const userRef = session?.user?.id || session?.user?.email || "guest"

  const buildLink = (campaign: Campaign) => {
    const tag = customTags[campaign.id]?.trim()
    const params = new URLSearchParams({ ref: userRef })
    if (tag) {
      params.append("sub", tag)
    }
    return `${campaign.baseUrl}?${params.toString()}`
  }

  const handleGenerateLink = (campaign: Campaign) => {
    if (!session) {
      setFeedback("Vui lòng đăng nhập để tạo link chiến dịch.")
      return
    }

    const link = buildLink(campaign)
    setGeneratedLinks((prev) => ({ ...prev, [campaign.id]: link }))
    setFeedback("Link đã được tạo. Bạn có thể copy và sử dụng ngay!")
  }

  const handleCopy = async (campaignId: string) => {
    const link = generatedLinks[campaignId]
    if (!link) return
    try {
      await navigator.clipboard.writeText(link)
      setFeedback("Đã copy link vào clipboard")
    } catch (error) {
      setFeedback("Không thể copy link, hãy copy thủ công.")
    }
  }

  return (
    <div className="relative min-h-screen bg-black text-white">
      <Header />

      <div className="mx-auto max-w-5xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.3em] text-rose-300">Chiến dịch</p>
          <h1 className="mt-3 text-3xl font-semibold">Kho chiến dịch Face Wash Fox</h1>
          <p className="mt-2 text-gray-400">
            Chọn chiến dịch, tạo link có gắn ref riêng của bạn và chia sẻ để nhận hoa hồng.
          </p>
          {!session && (
            <div className="mt-4 rounded-2xl border border-yellow-500/40 bg-yellow-500/10 p-4 text-sm text-yellow-200">
              Bạn cần đăng nhập để tạo link cá nhân hóa. Nhấn &quotSign in&quot ở góc phải màn hình để tiếp tục.
            </div>
          )}
          {feedback && (
            <p className="mt-3 text-sm text-emerald-300">{feedback}</p>
          )}
        </div>

        <div className="space-y-6">
          {CAMPAIGNS.map((campaign) => (
            <div
              key={campaign.id}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur transition hover:border-white/30"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-rose-400">#{campaign.id}</p>
                  <h2 className="mt-2 text-2xl font-semibold">{campaign.name}</h2>
                  <p className="mt-2 text-gray-300">{campaign.description}</p>
                  <div className="mt-3 inline-flex rounded-full border border-rose-500/40 px-4 py-1 text-sm text-rose-300">
                    {campaign.payout}
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-gray-300">
                  <p className="text-xs uppercase tracking-[0.3em] text-gray-400">Tài nguyên</p>
                  <ul className="mt-2 space-y-1">
                    {campaign.assets.map((asset) => (
                      <li key={asset} className="flex items-center gap-2">
                        <span className="text-rose-400">•</span>
                        {asset}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={campaign.baseUrl}
                    target="_blank"
                    className="mt-3 inline-flex text-xs font-semibold text-rose-300 hover:text-rose-200"
                  >
                    Xem landing &gt;
                  </Link>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4">
                <div className="flex flex-col gap-3 md:flex-row md:items-center">
                  <div className="flex-1">
                    <label className="text-xs uppercase tracking-[0.3em] text-gray-400">
                      Tag chiến dịch (tuỳ chọn)
                    </label>
                    <input
                      type="text"
                      value={customTags[campaign.id] || ""}
                      onChange={(event) =>
                        setCustomTags((prev) => ({ ...prev, [campaign.id]: event.target.value }))
                      }
                      placeholder="Ví dụ: tiktok-12-12"
                      className="mt-2 w-full rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/40"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleGenerateLink(campaign)}
                    className="rounded-2xl bg-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={!session}
                  >
                    {session ? "Tạo link" : "Đăng nhập để tạo"}
                  </button>
                </div>

                {generatedLinks[campaign.id] && (
                  <div className="mt-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-400">Link của bạn</p>
                    <div className="mt-2 flex flex-col gap-3 md:flex-row">
                      <input
                        type="text"
                        readOnly
                        value={generatedLinks[campaign.id]}
                        className="flex-1 rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-rose-200"
                      />
                      <button
                        onClick={() => handleCopy(campaign.id)}
                        className="rounded-2xl border border-white/20 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                        type="button"
                      >
                        Copy link
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
