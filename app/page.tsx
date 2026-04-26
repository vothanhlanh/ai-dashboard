import { Sidebar } from "@/components/sidebar"
import { KPICard } from "@/components/kpi-card"
import { AnomalyTable } from "@/components/anomaly-table"
import { Activity, BarChart3 } from "lucide-react"

const kpiData = [
  { label: "Total Volume", value: "$2.4M", change: "+12.5%", trend: "up" as const },
  { label: "Active Trades", value: "847", change: "+3.2%", trend: "up" as const },
  { label: "Success Rate", value: "94.2%", change: "+0.8%", trend: "up" as const },
  { label: "Avg. Return", value: "18.3%", change: "-2.1%", trend: "down" as const },
]

export default function Home() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      {/* Main content with radial glow background */}
      <main className="ml-60 flex-1 radial-glow">
        <div className="p-8">
          <div className="space-y-8">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-white">
                  Dashboard
                </h1>
                <p className="mt-1.5 text-[13px] text-[#64748b]">
                  Real-time trading analytics and anomaly detection
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-white/[0.03] px-3 py-2 ring-1 ring-white/[0.06]">
                <div className="h-2 w-2 animate-pulse rounded-full bg-[#22c55e]" />
                <span className="text-[12px] font-medium text-[#94a3b8]">Live</span>
              </div>
            </div>

            {/* KPI Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {kpiData.map((kpi) => (
                <KPICard key={kpi.label} {...kpi} />
              ))}
            </div>

            {/* Chart Section */}
            <div className="glass-card gradient-border soft-shadow inner-glow rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[15px] font-semibold text-white">
                    Performance Overview
                  </h2>
                  <p className="mt-1 text-[12px] text-[#64748b]">
                    Trading performance over the last 30 days
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="rounded-lg bg-[#22c55e]/10 px-3 py-1.5 text-[11px] font-semibold text-[#22c55e] transition-all duration-200 hover:bg-[#22c55e]/20">
                    1D
                  </button>
                  <button className="rounded-lg bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-[#64748b] transition-all duration-200 hover:bg-white/[0.06] hover:text-[#94a3b8]">
                    1W
                  </button>
                  <button className="rounded-lg bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-[#64748b] transition-all duration-200 hover:bg-white/[0.06] hover:text-[#94a3b8]">
                    1M
                  </button>
                  <button className="rounded-lg bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-[#64748b] transition-all duration-200 hover:bg-white/[0.06] hover:text-[#94a3b8]">
                    ALL
                  </button>
                </div>
              </div>
              <div className="relative mt-6 flex h-72 items-center justify-center overflow-hidden rounded-lg border border-dashed border-white/[0.08] bg-gradient-to-b from-white/[0.02] to-transparent">
                {/* Inner glow effect */}
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(34,197,94,0.03)]" />
                
                {/* Chart placeholder content */}
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.03] ring-1 ring-white/[0.06]">
                    <BarChart3 className="h-6 w-6 text-[#64748b]" />
                  </div>
                  <div>
                    <p className="text-[13px] font-medium text-[#94a3b8]">
                      Chart Visualization
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#64748b]">
                      Interactive trading charts will appear here
                    </p>
                  </div>
                </div>

                {/* Decorative grid lines */}
                <div className="pointer-events-none absolute inset-0 opacity-[0.03]" style={{
                  backgroundImage: `
                    linear-gradient(to right, #fff 1px, transparent 1px),
                    linear-gradient(to bottom, #fff 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px'
                }} />
              </div>
            </div>

            {/* Anomaly Table */}
            <AnomalyTable />

            {/* Quick Stats Row */}
            <div className="grid gap-5 lg:grid-cols-3">
              <div className="glass-card gradient-border soft-shadow inner-glow rounded-xl p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#22c55e]/10">
                    <Activity className="h-5 w-5 text-[#22c55e]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#64748b]">
                      System Status
                    </p>
                    <p className="mt-0.5 text-[14px] font-semibold text-[#22c55e]">
                      All Systems Operational
                    </p>
                  </div>
                </div>
              </div>
              <div className="glass-card gradient-border soft-shadow inner-glow rounded-xl p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f59e0b]/10">
                    <Activity className="h-5 w-5 text-[#f59e0b]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#64748b]">
                      Active Alerts
                    </p>
                    <p className="mt-0.5 text-[14px] font-semibold text-[#f59e0b]">
                      3 Warnings Detected
                    </p>
                  </div>
                </div>
              </div>
              <div className="glass-card gradient-border soft-shadow inner-glow rounded-xl p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#3b82f6]/10">
                    <Activity className="h-5 w-5 text-[#3b82f6]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#64748b]">
                      Data Latency
                    </p>
                    <p className="mt-0.5 text-[14px] font-semibold text-[#3b82f6]">
                      12ms Average
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
