"use client"

import { createContext, useContext, useState } from "react"
import type { ReactNode } from "react"

interface TabsContextValue {
  value: string
  setValue: (val: string) => void
}

const TabsContext = createContext<TabsContextValue | null>(null)

export function Tabs({
  defaultValue,
  children,
  className = "",
}: {
  defaultValue: string
  children: ReactNode
  className?: string
}) {
  const [value, setValue] = useState(defaultValue)
  return (
    <div className={className}>
      <TabsContext.Provider value={{ value, setValue }}>{children}</TabsContext.Provider>
    </div>
  )
}

export function TabsList({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 rounded-full border border-white/10 bg-white/5 p-1 ${className}`}>
      {children}
    </div>
  )
}

export function TabsTrigger({
  value,
  children,
  className = "",
}: {
  value: string
  children: ReactNode
  className?: string
}) {
  const ctx = useTabsContext()
  const active = ctx.value === value
  return (
    <button
      type="button"
      onClick={() => ctx.setValue(value)}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        active ? "bg-orange-500 text-white shadow" : "text-muted-foreground hover:text-foreground"
      } ${className}`}
    >
      {children}
    </button>
  )
}

export function TabsContent({ value, children, className = "" }: { value: string; children: ReactNode; className?: string }) {
  const ctx = useTabsContext()
  if (ctx.value !== value) return null
  return <div className={className}>{children}</div>
}

function useTabsContext() {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error("Tabs components must be used inside <Tabs>")
  return ctx
}
