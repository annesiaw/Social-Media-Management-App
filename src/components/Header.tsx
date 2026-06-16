'use client'

import { usePathname } from 'next/navigation'
import { Bell, Search } from 'lucide-react'

const pageTitles: Record<string, { title: string; description: string }> = {
  '/dashboard': { title: 'Dashboard', description: 'Overview of your social media performance' },
  '/scheduler': { title: 'Scheduler', description: 'Manage your content queue and schedule' },
  '/create': { title: 'Create Post', description: 'Compose and schedule a new post' },
  '/drafts': { title: 'Drafts & Library', description: 'Your saved drafts and content library' },
  '/analytics': { title: 'Analytics', description: 'Performance insights across all platforms' },
  '/accounts': { title: 'Accounts', description: 'Connected social media accounts' },
  '/settings': { title: 'Settings', description: 'App preferences and configuration' },
}

export default function Header() {
  const pathname = usePathname()
  const page = pageTitles[pathname] ?? { title: 'Social Studio', description: '' }

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">{page.title}</h1>
        {page.description && <p className="text-sm text-slate-500">{page.description}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search posts..."
            className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent w-56 placeholder:text-slate-400"
          />
        </div>

        <button className="relative w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center hover:bg-slate-100 transition-colors">
          <Bell className="w-4 h-4 text-slate-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-violet-600 rounded-full" />
        </button>
      </div>
    </header>
  )
}
