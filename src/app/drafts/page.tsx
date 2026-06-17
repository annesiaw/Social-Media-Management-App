'use client'

import { useState } from 'react'
import Link from 'next/link'
import { format } from 'date-fns'
import { PlusCircle, Search, Library, Clock, CheckCircle2, FileEdit, AlertCircle, MoreHorizontal, Image, Trash2 } from 'lucide-react'
import PlatformBadge from '@/components/PlatformBadge'
import { usePosts } from '@/lib/posts-context'
import type { Platform, Post } from '@/lib/types'

const allPlatforms: Platform[] = ['instagram', 'twitter', 'linkedin', 'tiktok', 'facebook']

const platformLabel: Record<Platform, string> = {
  instagram: 'Instagram',
  twitter: 'X (Twitter)',
  linkedin: 'LinkedIn',
  tiktok: 'TikTok',
  facebook: 'Facebook',
}

const statusConfig = {
  scheduled: { label: 'Scheduled', icon: Clock, color: 'text-violet-600', bg: 'bg-violet-50' },
  published: { label: 'Published', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  draft: { label: 'Draft', icon: FileEdit, color: 'text-amber-600', bg: 'bg-amber-50' },
  failed: { label: 'Failed', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
}

function DraftCard({ post, onDelete }: { post: Post; onDelete: (id: string) => void }) {
  const [showMenu, setShowMenu] = useState(false)
  const status = statusConfig[post.status]
  const StatusIcon = status.icon

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 hover:border-violet-200 hover:shadow-sm transition-all group relative">
      <div className="flex items-start justify-between gap-3">
        <p className="text-slate-700 text-sm leading-relaxed line-clamp-3 flex-1">{post.content}</p>
        <div className="relative flex-shrink-0">
          <button
            onClick={() => setShowMenu((v) => !v)}
            className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-7 bg-white border border-slate-200 rounded-xl shadow-lg z-10 py-1 w-36">
              <button
                onClick={() => { onDelete(post.id); setShowMenu(false) }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {post.mediaUrls.length > 0 && (
        <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
          <Image className="w-3.5 h-3.5" />
          {post.mediaUrls.length} media file{post.mediaUrls.length > 1 ? 's' : ''} attached
        </div>
      )}

      <div className="mt-3 flex items-center flex-wrap gap-1.5">
        {post.platforms.map((p) => (
          <PlatformBadge key={p} platform={p} />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full ${status.bg} ${status.color}`}>
          <StatusIcon className="w-3 h-3" />
          {status.label}
        </div>
        <span className="text-xs text-slate-400">
          Created {format(new Date(post.createdAt), 'MMM d')}
        </span>
      </div>
    </div>
  )
}

export default function DraftsPage() {
  const { posts, deletePost } = usePosts()
  const [search, setSearch] = useState('')
  const [filterPlatform, setFilterPlatform] = useState<Platform | 'all'>('all')

  const draftPosts = posts.filter((p) => p.status === 'draft')

  const filtered = draftPosts.filter((p) => {
    const matchesSearch =
      !search ||
      p.content.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some((t) => t.includes(search.toLowerCase()))
    const matchesPlatform = filterPlatform === 'all' || p.platforms.includes(filterPlatform)
    return matchesSearch && matchesPlatform
  })

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1 flex-wrap">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search drafts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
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
        <span>
          {filtered.length} draft{filtered.length !== 1 ? 's' : ''}
        </span>
        {filterPlatform !== 'all' && <span>· filtered by {platformLabel[filterPlatform]}</span>}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((post) => (
            <DraftCard key={post.id} post={post} onDelete={deletePost} />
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
