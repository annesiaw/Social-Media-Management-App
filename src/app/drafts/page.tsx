'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PlusCircle, Search, Library } from 'lucide-react'
import PostCard from '@/components/PostCard'
import { posts } from '@/lib/mock-data'
import type { Platform } from '@/lib/types'

const draftPosts = posts.filter((p) => p.status === 'draft')

const allPlatforms: Platform[] = ['instagram', 'twitter', 'linkedin', 'tiktok', 'facebook']

const platformLabel: Record<Platform, string> = {
  instagram: 'Instagram',
  twitter: 'X (Twitter)',
  linkedin: 'LinkedIn',
  tiktok: 'TikTok',
  facebook: 'Facebook',
}

export default function DraftsPage() {
  const [search, setSearch] = useState('')
  const [filterPlatform, setFilterPlatform] = useState<Platform | 'all'>('all')

  const filtered = draftPosts.filter((p) => {
    const matchesSearch =
      !search || p.content.toLowerCase().includes(search.toLowerCase()) || p.tags.some((t) => t.includes(search.toLowerCase()))
    const matchesPlatform = filterPlatform === 'all' || p.platforms.includes(filterPlatform)
    return matchesSearch && matchesPlatform
  })

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search drafts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setFilterPlatform('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                filterPlatform === 'all'
                  ? 'bg-violet-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              All
            </button>
            {allPlatforms.map((p) => (
              <button
                key={p}
                onClick={() => setFilterPlatform(filterPlatform === p ? 'all' : p)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  filterPlatform === p
                    ? 'bg-violet-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {platformLabel[p]}
              </button>
            ))}
          </div>
        </div>

        <Link
          href="/create"
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors flex-shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          New Draft
        </Link>
      </div>

      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Library className="w-4 h-4" />
        <span>{filtered.length} draft{filtered.length !== 1 ? 's' : ''}</span>
        {filterPlatform !== 'all' && <span>· filtered by {platformLabel[filterPlatform]}</span>}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Library className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-semibold text-slate-600 mb-1">
            {search || filterPlatform !== 'all' ? 'No drafts match your filters' : 'No drafts yet'}
          </h3>
          <p className="text-sm text-slate-400 mb-4">
            {search || filterPlatform !== 'all'
              ? 'Try adjusting your search or filter.'
              : 'Start writing and save your ideas as drafts.'}
          </p>
          {!search && filterPlatform === 'all' && (
            <Link
              href="/create"
              className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              Create Draft
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
