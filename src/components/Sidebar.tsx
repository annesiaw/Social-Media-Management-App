'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  CalendarClock,
  PenSquare,
  Library,
  BarChart3,
  Users,
  Settings,
  Zap,
  ExternalLink,
} from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/scheduler', label: 'Scheduler', icon: CalendarClock },
  { href: '/create', label: 'Create Post', icon: PenSquare },
  { href: '/drafts', label: 'Drafts & Library', icon: Library },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/accounts', label: 'Accounts', icon: Users },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-60 bg-slate-900 flex flex-col h-screen sticky top-0 flex-shrink-0">
      <div className="p-5 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm leading-tight">Social Studio</div>
            <div className="text-slate-400 text-xs">Management App</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                active
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t border-slate-800 space-y-0.5">
        <a
          href="#"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <ExternalLink className="w-4 h-4 flex-shrink-0" />
          <span>Inspiration App</span>
          <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
        </a>
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <Settings className="w-4 h-4 flex-shrink-0" />
          Settings
        </Link>

        <div className="px-3 py-2.5 mt-2">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-violet-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              CS
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium text-slate-300 truncate">Creative Studio</div>
              <div className="text-xs text-slate-500 truncate">Pro plan</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
