'use client'

import { format } from 'date-fns'
import { Clock, CheckCircle2, FileEdit, AlertCircle, MoreHorizontal, Image } from 'lucide-react'
import PlatformBadge from './PlatformBadge'
import type { Post } from '@/lib/types'

const statusConfig = {
  scheduled: { label: 'Scheduled', icon: Clock, color: 'text-violet-600', bg: 'bg-violet-50' },
  published: { label: 'Published', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  draft: { label: 'Draft', icon: FileEdit, color: 'text-amber-600', bg: 'bg-amber-50' },
  failed: { label: 'Failed', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
}

interface PostCardProps {
  post: Post
  compact?: boolean
}

export default function PostCard({ post, compact = false }: PostCardProps) {
  const status = statusConfig[post.status]
  const StatusIcon = status.icon

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 hover:border-violet-200 hover:shadow-sm transition-all group">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className={`text-slate-700 text-sm leading-relaxed ${compact ? 'line-clamp-2' : 'line-clamp-3'}`}>
            {post.content}
          </p>
        </div>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 flex-shrink-0">
          <MoreHorizontal className="w-4 h-4" />
        </button>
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
        {post.scheduledAt && (
          <span className="text-xs text-slate-400">
            {format(new Date(post.scheduledAt), 'MMM d, h:mm a')}
          </span>
        )}
        {!post.scheduledAt && post.status === 'draft' && (
          <span className="text-xs text-slate-400">
            Created {format(new Date(post.createdAt), 'MMM d')}
          </span>
        )}
      </div>
    </div>
  )
}
