import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Affiliate Commission Manager",
  description: "Manage affiliate commissions, clicks, and payouts",
}

export default function CommissionsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
