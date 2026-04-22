import type { HTMLAttributes, ReactNode } from "react"

type BadgeVariant = "default" | "success" | "warning" | "secondary" | "outline"

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  children: ReactNode
}

const styles: Record<BadgeVariant, string> = {
  default: "bg-white/10 text-white border border-white/20",
  success: "bg-emerald-500/10 text-emerald-200 border border-emerald-500/30",
  warning: "bg-yellow-500/10 text-yellow-200 border border-yellow-500/30",
  secondary: "bg-blue-500/10 text-blue-200 border border-blue-500/30",
  outline: "border border-white/30 text-white",
}

export function Badge({ variant = "default", className = "", children, ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
