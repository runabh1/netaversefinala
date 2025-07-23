'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { BotMessageSquare, FileText, HeartPulse, LayoutDashboard, Mic, Newspaper, Search, Users } from 'lucide-react'

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/dashboard/lokjan-pulse', icon: HeartPulse, label: 'Pulse' },
  { href: '/dashboard/news-portal', icon: Newspaper, label: 'News' },
  { href: '/dashboard/problem-checker', icon: Search, label: 'Problems' },
  { href: '/dashboard/scheme-match', icon: Users, label: 'Schemes' },
  { href: '/dashboard/speech-generator', icon: Mic, label: 'Speech' },
  { href: '/dashboard/birodhi-bot', icon: BotMessageSquare, label: 'BirodhiBot' },
]

export function MobileNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t bg-card/80 backdrop-blur-lg sm:hidden">
      <div className="flex h-16 items-center justify-around">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center gap-1 rounded-lg p-2 transition-colors',
              pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}
