'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { BotMessageSquare, FileText, HeartPulse, LayoutDashboard, Mic, Newspaper, Search, Users, Activity, Home, Scale } from 'lucide-react'

const navItems = [
  { href: '/', icon: Home, label: 'Dashboard' },
  { href: '/dashboard/constituency-pulse', icon: Activity, label: 'Pulse' },
  { href: '/dashboard/news-portal', icon: Newspaper, label: 'News' },
  { href: '/dashboard/problem-checker', icon: Search, label: 'Problems' },
  { href: '/dashboard/speech-generator', icon: Mic, label: 'Speech' },
  { href: '/dashboard/birodhi-bot', icon: BotMessageSquare, label: 'BirodhiBot' },
  { href: '/dashboard/legal-advisor', icon: Scale, label: 'Legal' },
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
              pathname === item.href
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
