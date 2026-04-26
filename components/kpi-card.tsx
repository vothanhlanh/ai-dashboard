"use client"

import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown } from "lucide-react"

interface KPICardProps {
  label: string
  value: string
  change: string
  trend: "up" | "down"
}

export function KPICard({ label, value, change, trend }: KPICardProps) {
  const isPositive = trend === "up"

  return (
    <div
      className={cn(
        "group relative rounded-xl p-5 transition-all duration-300 ease-out",
        "glass-card gradient-border soft-shadow inner-glow card-hover-glow"
      )}
    >
      {/* Intense hover glow overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-all duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#22c55e]/15 via-transparent to-[#3b82f6]/10" />
        <div className="absolute inset-0 rounded-xl shadow-[inset_0_0_30px_rgba(34,197,94,0.1)]" />
      </div>

      <div className="relative">
        <p className="text-[12px] font-semibold uppercase tracking-wider text-[#94a3b8] transition-colors duration-200 group-hover:text-white/80">
          {label}
        </p>
        <div className="mt-3 flex items-baseline gap-3">
          <span className="text-3xl font-bold tracking-tight text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">
            {value}
          </span>
          <div
            className={cn(
              "flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all duration-200",
              isPositive
                ? "badge-active"
                : "badge-critical"
            )}
          >
            {isPositive ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            {change}
          </div>
        </div>
      </div>
    </div>
  )
}
