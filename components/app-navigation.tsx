"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Activity, LogOut, Home, BarChart3, TrendingUp } from "lucide-react"

interface AppNavigationProps {
  userName?: string
  onLogout?: () => void
}

export function AppNavigation({ userName, onLogout }: AppNavigationProps) {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/reports", label: "Reports", icon: BarChart3 },
    { href: "/demo", label: "Demo", icon: TrendingUp },
  ]

  return (
    <nav className="border-b border-slate-800 backdrop-blur-sm sticky top-0 z-50 bg-slate-950/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Activity className="w-6 h-6 text-cyan-400" />
            <span className="font-bold text-lg text-white hidden sm:inline">WaterBorne Spike Detector</span>
            <span className="font-bold text-lg text-white sm:hidden">WBSD</span>
          </Link>

          {/* Nav Items */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.href}
                  variant={isActive(item.href) ? "default" : "ghost"}
                  size="sm"
                  asChild
                  className="gap-2"
                >
                  <Link href={item.href}>
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                </Button>
              )
            })}
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            {userName && <span className="text-sm text-slate-400 hidden sm:inline">{userName}</span>}
            {onLogout && (
              <Button variant="outline" size="sm" onClick={onLogout} className="gap-2 bg-transparent">
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden flex items-center gap-1 pb-2 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.href}
                variant={isActive(item.href) ? "default" : "ghost"}
                size="sm"
                asChild
                className="gap-1 flex-shrink-0"
              >
                <Link href={item.href}>
                  <Icon className="w-4 h-4" />
                  <span className="text-xs">{item.label}</span>
                </Link>
              </Button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
