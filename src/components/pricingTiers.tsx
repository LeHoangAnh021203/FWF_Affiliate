"use client"
import { Check } from 'lucide-react'
import { Button } from "@/components/ui/Button"

export function PricingTiers() {
  const tiers = [
    {
      name: "Starter",
      price: "Miễn Phí",
      description: "Hoàn hảo để bắt đầu",
      features: [
        "Truy cập 1 chiến dịch",
        "Dashboard cơ bản",
        "Hoa hồng lên đến 15%",
        "Hỗ trợ email",
        "Dữ liệu lưu trữ 30 ngày"
      ],
      highlighted: false
    },
    {
      name: "Professional",
      price: "$99",
      period: "/tháng",
      description: "Cho những người có sòng phẳng",
      features: [
        "Truy cập không giới hạn chiến dịch",
        "Dashboard nâng cao + API",
        "Hoa hồng lên đến 25%",
        "Hỗ trợ ưu tiên 24/7",
        "Dữ liệu lưu trữ 1 năm",
        "Công cụ tiếp thị nâng cao",
        "Quản lý đội nhóm"
      ],
      highlighted: true
    },
    {
      name: "Enterprise",
      price: "Tùy chỉnh",
      description: "Cho các đội quy mô lớn",
      features: [
        "Tất cả trong gói Professional",
        "Hoa hồng tùy chỉnh",
        "Tài khoản chuyên dụng",
        "SLA đảm bảo",
        "Hỗ trợ kỹ thuật chuyên dụng",
        "Tích hợp tùy chỉnh",
        "Phân tích nâng cao"
      ],
      highlighted: false
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div 
              key={index} 
              className={`rounded-lg border transition-all ${
                tier.highlighted 
                  ? 'border-primary bg-primary/5 ring-2 ring-primary/20 shadow-lg relative scale-105' 
                  : 'border-border hover:border-primary/30'
              } p-8`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    Được Đề Xuất
                  </span>
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <p className="text-muted-foreground text-sm mb-6">{tier.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">{tier.price}</span>
                {tier.period && <span className="text-muted-foreground text-sm">{tier.period}</span>}
              </div>
              <Button 
                className="w-full mb-8" 
                variant={tier.highlighted ? "primary" : "outline"}
              >
                Bắt Đầu Ngay
              </Button>
              <ul className="space-y-4">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
