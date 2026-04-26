"use client"

import { cn } from "@/lib/utils"
import { AlertTriangle, TrendingDown, TrendingUp } from "lucide-react"

type Status = "active" | "warning" | "critical"

interface AnomalyData {
  id: string
  asset: string
  price: string
  change: string
  volume: string
  anomalyScore: number
  status: Status
}

const data: AnomalyData[] = [
  { id: "1", asset: "BTC/USDT", price: "$67,842.50", change: "+2.34%", volume: "$1.2B", anomalyScore: 0.12, status: "active" },
  { id: "2", asset: "ETH/USDT", price: "$3,521.80", change: "+1.87%", volume: "$845M", anomalyScore: 0.08, status: "active" },
  { id: "3", asset: "SOL/USDT", price: "$142.35", change: "-3.21%", volume: "$312M", anomalyScore: 0.67, status: "warning" },
  { id: "4", asset: "XRP/USDT", price: "$0.5234", change: "-8.45%", volume: "$198M", anomalyScore: 0.92, status: "critical" },
  { id: "5", asset: "ADA/USDT", price: "$0.4521", change: "+0.45%", volume: "$87M", anomalyScore: 0.15, status: "active" },
  { id: "6", asset: "AVAX/USDT", price: "$35.67", change: "-5.12%", volume: "$156M", anomalyScore: 0.73, status: "warning" },
  { id: "7", asset: "DOGE/USDT", price: "$0.1234", change: "-12.34%", volume: "$423M", anomalyScore: 0.95, status: "critical" },
]

export function AnomalyTable() {
  return (
    <div className="glass-card gradient-border soft-shadow inner-glow overflow-hidden rounded-xl">
      <div className="border-b border-white/[0.08] px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ef4444]/20">
            <AlertTriangle className="h-4 w-4 text-[#ef4444]" />
          </div>
          <div>
            <h2 className="text-[15px] font-bold text-white">Asset Monitoring</h2>
            <p className="text-[11px] text-[#64748b]">
              Real-time anomaly detection across trading pairs
            </p>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.08] bg-black/30">
              <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-[#94a3b8]">
                Asset
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-[#94a3b8]">
                Price
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-[#94a3b8]">
                24h Change
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-[#94a3b8]">
                Volume
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-[#94a3b8]">
                Anomaly Score
              </th>
              <th className="px-6 py-3.5 text-left text-[11px] font-bold uppercase tracking-wider text-[#94a3b8]">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {data.map((row) => {
              const isCritical = row.status === "critical"
              const isWarning = row.status === "warning"
              const isNegative = row.change.startsWith("-")

              return (
                <tr
                  key={row.id}
                  className={cn(
                    "group transition-all duration-300",
                    isCritical && "pulse-critical bg-[#ef4444]/[0.05]",
                    isWarning && "warning-glow",
                    "hover:bg-white/[0.05]"
                  )}
                >
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={cn(
                      "text-[13px] font-bold",
                      isCritical ? "critical-text" : isWarning ? "warning-text" : "text-white"
                    )}>
                      {row.asset}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={cn(
                      "text-[13px] font-mono font-semibold",
                      isCritical ? "critical-text" : "text-[#e2e8f0]"
                    )}>
                      {row.price}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      {isNegative ? (
                        <TrendingDown className={cn(
                          "h-4 w-4",
                          isCritical ? "text-[#ef4444] drop-shadow-[0_0_6px_rgba(239,68,68,0.6)]" : "text-[#ef4444]"
                        )} />
                      ) : (
                        <TrendingUp className="h-4 w-4 text-[#22c55e] drop-shadow-[0_0_4px_rgba(34,197,94,0.4)]" />
                      )}
                      <span
                        className={cn(
                          "text-[13px] font-mono font-bold",
                          isNegative 
                            ? isCritical ? "critical-text" : "text-[#ef4444]"
                            : "positive-text"
                        )}
                      >
                        {row.change}
                      </span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="text-[13px] font-medium text-[#94a3b8]">{row.volume}</span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-white/10">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-300",
                            row.anomalyScore >= 0.8
                              ? "progress-critical"
                              : row.anomalyScore >= 0.5
                                ? "progress-warning"
                                : "progress-normal"
                          )}
                          style={{ width: `${row.anomalyScore * 100}%` }}
                        />
                      </div>
                      <span className={cn(
                        "text-[12px] font-mono font-bold",
                        row.anomalyScore >= 0.8 ? "critical-text" :
                        row.anomalyScore >= 0.5 ? "warning-text" : "text-[#94a3b8]"
                      )}>
                        {row.anomalyScore.toFixed(2)}
                      </span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide",
                        row.status === "critical" && "badge-critical",
                        row.status === "warning" && "badge-warning",
                        row.status === "active" && "badge-active"
                      )}
                    >
                      {row.status === "critical" && (
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
                      )}
                      {row.status}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
