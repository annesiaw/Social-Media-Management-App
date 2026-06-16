import Link from 'next/link'
import { format } from 'date-fns'
import { PlusCircle, CalendarDays, Clock } from 'lucide-react'
import PostCard from '@/components/PostCard'
import { posts } from '@/lib/mock-data'
import type { Platform } from '@/lib/types'

const scheduledPosts = posts
  .filter((p) => p.status === 'scheduled')
  .sort((a, b) => new Date(a.scheduledAt!).getTime() - new Date(b.scheduledAt!).getTime())

const groupedByDay = scheduledPosts.reduce<Record<string, typeof scheduledPosts>>((acc, post) => {
  const day = format(new Date(post.scheduledAt!), 'EEEE, MMMM d')
  if (!acc[day]) acc[day] = []
  acc[day].push(post)
  return acc
}, {})

const platformColors: Record<Platform, string> = {
  instagram: 'bg-pink-400',
  twitter: 'bg-slate-700',
  linkedin: 'bg-blue-500',
  tiktok: 'bg-gray-800',
  facebook: 'bg-indigo-500',
}

export default function SchedulerPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <CalendarDays className="w-4 h-4" />
          <span>{scheduledPosts.length} posts scheduled</span>
        </div>
        <Link
          href="/create"
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          New Post
        </Link>
      </div>

      <div className="grid grid-cols-7 gap-1 bg-white rounded-xl border border-slate-200 p-4">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
          const dayNum = 15 + i
          const hasPost = scheduledPosts.some((p) => {
            const d = new Date(p.scheduledAt!)
            return d.getDate() === dayNum
          })
          const isToday = dayNum === 16
          return (
            <div
              key={day}
              className={`flex flex-col items-center py-3 rounded-lg cursor-pointer transition-colors ${
                isToday ? 'bg-violet-600' : 'hover:bg-slate-50'
              }`}
            >
              <span className={`text-xs font-medium mb-1 ${isToday ? 'text-violet-200' : 'text-slate-400'}`}>
                {day}
              </span>
              <span className={`text-sm font-bold ${isToday ? 'text-white' : 'text-slate-700'}`}>{dayNum}</span>
              {hasPost && (
                <div className="mt-1.5 flex gap-0.5">
                  {scheduledPosts
                    .filter((p) => new Date(p.scheduledAt!).getDate() === dayNum)
                    .flatMap((p) => p.platforms)
                    .slice(0, 3)
                    .map((platform, pi) => (
                      <span
                        key={pi}
                        className={`w-1.5 h-1.5 rounded-full ${platformColors[platform]}`}
                      />
                    ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="space-y-6">
        {Object.entries(groupedByDay).map(([day, dayPosts]) => (
          <div key={day}>
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-sm font-semibold text-slate-700">{day}</h2>
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-xs text-slate-400">{dayPosts.length} post{dayPosts.length > 1 ? 's' : ''}</span>
            </div>
            <div className="space-y-3">
              {dayPosts.map((post) => (
                <div key={post.id} className="flex gap-3">
                  <div className="flex flex-col items-center pt-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <div className="w-px flex-1 bg-slate-200 mt-1.5" />
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="text-xs text-slate-400 mb-1.5 font-medium">
                      {format(new Date(post.scheduledAt!), 'h:mm a')}
                    </div>
                    <PostCard post={post} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {scheduledPosts.length === 0 && (
        <div className="text-center py-16">
          <CalendarDays className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-semibold text-slate-600 mb-1">No posts scheduled</h3>
          <p className="text-sm text-slate-400 mb-4">Get started by creating your first scheduled post.</p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            Create Post
          </Link>
        </div>
      )}
    </div>
  )
}
