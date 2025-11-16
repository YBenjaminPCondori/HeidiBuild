'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Calendar, MessageCircle, Pill, Settings, LayoutDashboard } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Navigation() {
  const pathname = usePathname()

  const navItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/timeline', icon: Calendar, label: 'Timeline' },
    { href: '/medications', icon: Pill, label: 'Medications' },
    { href: '/chat', icon: MessageCircle, label: 'Health Guide' },
    { href: '/settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <nav className="border-b bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg font-semibold text-primary-foreground">H</span>
            </div>
            <span className="text-lg font-semibold">Health Companion</span>
          </div>

          <div className="hidden md:flex md:gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                    'hover:bg-accent hover:text-accent-foreground',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isActive && 'bg-accent text-accent-foreground'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
