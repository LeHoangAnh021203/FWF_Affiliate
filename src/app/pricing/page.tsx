import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { PricingHero } from "@/components/pricingHero"
import { PricingTiers } from "@/components/pricingTiers"
import { PricingFAQ } from "@/components/pricingFaq"
import { CTASection } from "@/components/ctaSection"

export const metadata: Metadata = {
  title: "Bảng Giá | Face Wash Fox Affiliate Program",
  description: "Xem các gói affiliate của chúng tôi. Bắt đầu miễn phí hoặc nâng cấp lên Professional hoặc Enterprise để có thêm tính năng.",
}

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <PricingHero />
      <PricingTiers />
      <PricingFAQ />
      <CTASection />
    </div>
  )
}
