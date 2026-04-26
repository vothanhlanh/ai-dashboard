"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  BarChart3,
  AlertTriangle,
  FileText,
  Settings,
  Activity,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: AlertTriangle, label: "Anomaly Detection", href: "/anomaly" },
  { icon: FileText, label: "Reports", href: "/reports" },
  { icon: Settings, label: "Settings", href: "/settings" },
]

export function Sidebar() {
  const [activeItem, setActiveItem] = useState("Dashboard")

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-60 border-r border-white/[0.06] bg-[#010409]">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-white/[0.06] px-5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#22c55e]/20 to-[#22c55e]/5">
            <Activity className="h-5 w-5 text-[#22c55e]" />
            <div className="absolute inset-0 rounded-xl bg-[#22c55e]/10 blur-sm" />
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-white">
            TradePulse
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-5">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeItem === item.label
              return (
                <li key={item.label}>
                  <button
                    onClick={() => setActiveItem(item.label)}
                    className={cn(
                      "group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all duration-200 ease-out",
                      isActive
                        ? "text-[#22c55e]"
                        : "text-[#64748b] hover:text-[#94a3b8]"
                    )}
                  >
                    {/* Active background glow - stronger */}
                    {isActive && (
                      <>
                        <div className="absolute inset-0 rounded-lg bg-[#22c55e]/[0.15]" />
                        <div className="absolute inset-0 rounded-lg shadow-[inset_0_0_30px_rgba(34,197,94,0.25),0_0_20px_rgba(34,197,94,0.15)]" />
                      </>
                    )}

                    {/* Hover glow effect - stronger */}
                    <div
                      className={cn(
                        "absolute inset-0 rounded-lg opacity-0 transition-all duration-300",
                        !isActive && "group-hover:opacity-100 group-hover:bg-white/[0.06] group-hover:shadow-[inset_0_0_20px_rgba(255,255,255,0.03)]"
                      )}
                    />

                    {/* Left accent bar for active state - more prominent */}
                    <div
                      className={cn(
                        "absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full transition-all duration-200",
                        isActive
                          ? "bg-[#22c55e] opacity-100 shadow-[0_0_15px_rgba(34,197,94,0.8),0_0_30px_rgba(34,197,94,0.4)]"
                          : "opacity-0"
                      )}
                    />

                    <item.icon
                      className={cn(
                        "relative h-[18px] w-[18px] shrink-0 transition-all duration-300",
                        isActive
                          ? "text-[#22c55e] drop-shadow-[0_0_8px_rgba(34,197,94,0.7)]"
                          : "text-[#64748b] group-hover:text-white group-hover:drop-shadow-[0_0_4px_rgba(255,255,255,0.2)]"
                      )}
                    />
                    <span className={cn(
                      "relative flex-1 text-left transition-all duration-300",
                      isActive && "drop-shadow-[0_0_4px_rgba(34,197,94,0.3)]",
                      !isActive && "group-hover:text-white"
                    )}>{item.label}</span>
                    
                    {isActive && (
                      <ChevronRight className="relative h-3.5 w-3.5 text-[#22c55e]/60" />
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* User Profile */}
        <div className="border-t border-white/[0.08] p-3">
          <div className="group flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-300 hover:bg-white/[0.06] hover:shadow-[inset_0_0_20px_rgba(255,255,255,0.03)]">
            <div className="relative">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#22c55e]/40 to-[#3b82f6]/30 shadow-[0_0_15px_rgba(34,197,94,0.3)] transition-all duration-300 group-hover:shadow-[0_0_25px_rgba(34,197,94,0.5)]">
                <span className="text-sm font-bold text-white drop-shadow-[0_0_4px_rgba(255,255,255,0.3)]">JD</span>
              </div>
              {/* Online indicator with glow */}
              <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#010409] bg-[#22c55e] shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-[13px] font-semibold text-white transition-all duration-300 group-hover:drop-shadow-[0_0_4px_rgba(255,255,255,0.2)]">John Doe</p>
              <p className="truncate text-[11px] font-medium text-[#22c55e]/80">Pro Account</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
