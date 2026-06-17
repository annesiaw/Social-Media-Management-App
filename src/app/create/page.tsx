'use client'

import { useState } from 'react'
import {
  Send,
  Save,
  CalendarDays,
  Image,
  Hash,
  ChevronDown,
  ChevronUp,
  Sparkles,
  X,
  CheckCircle2,
  Clock,
} from 'lucide-react'
import PlatformBadge from '@/components/PlatformBadge'
import { inspirationItems } from '@/lib/mock-data'
import { usePosts } from '@/lib/posts-context'
import type { Platform } from '@/lib/types'

const platforms: { value: Platform; label: string }[] = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'twitter', label: 'X (Twitter)' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'facebook', label: 'Facebook' },
]

const platformLimits: Record<Platform, number> = {
  instagram: 2200,
  twitter: 280,
  linkedin: 3000,
  tiktok: 2200,
  facebook: 63206,
}

export default function CreatePostPage() {
  const { addPost } = usePosts()
  const [content, setContent] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(['instagram'])
  const [scheduleMode, setScheduleMode] = useState<'now' | 'schedule'>('now')
  const [scheduledDate, setScheduledDate] = useState('')
  const [scheduledTime, setScheduledTime] = useState('09:00')
  const [showInspirationPanel, setShowInspirationPanel] = useState(false)
  const [submitted, setSubmitted] = useState<'draft' | 'scheduled' | null>(null)

  const togglePlatform = (platform: Platform) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]
    )
  }

  const minCharLimit = selectedPlatforms.length
    ? Math.min(...selectedPlatforms.map((p) => platformLimits[p]))
    : 2200

  const charPercent = Math.min((content.length / minCharLimit) * 100, 100)
  const isOverLimit = content.length > minCharLimit

  const handleInspirationImport = (item: (typeof inspirationItems)[0]) => {
    setContent((prev) => (prev ? `${prev}\n\n${item.content}` : item.content))
    setShowInspirationPanel(false)
  }

  const makePost = (status: 'draft' | 'scheduled' | 'published') => ({
    id: `post-${Date.now()}`,
    content,
    platforms: selectedPlatforms,
    status,
    scheduledAt:
      status === 'scheduled' && scheduledDate
        ? `${scheduledDate}T${scheduledTime}:00`
        : status === 'published'
        ? new Date().toISOString()
        : null,
    mediaUrls: [],
    tags: content.match(/#\w+/g)?.map((t) => t.slice(1)) ?? [],
    createdAt: new Date().toISOString(),
  })

  const handleSaveDraft = () => {
    if (!content) return
    addPost(makePost('draft'))
    setSubmitted('draft')
    setTimeout(() => {
      setSubmitted(null)
      setContent('')
      setSelectedPlatforms(['instagram'])
    }, 2500)
  }

  const handleSchedule = () => {
    if (!content || selectedPlatforms.length === 0) return
    addPost(makePost(scheduleMode === 'now' ? 'published' : 'scheduled'))
    setSubmitted('scheduled')
    setTimeout(() => {
      setSubmitted(null)
      setContent('')
      setSelectedPlatforms(['instagram'])
      setScheduleMode('now')
    }, 2500)
  }

  return (
    <div className="max-w-3xl mx-auto">
      {submitted && (
        <div className="fixed top-6 right-6 z-50 bg-white border border-emerald-200 rounded-xl p-4 shadow-lg flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
          <div>
            <div className="font-medium text-slate-800">
              {submitted === 'draft' ? 'Draft saved!' : 'Post scheduled!'}
            </div>
            <div className="text-sm text-slate-500">
              {submitted === 'draft'
                ? 'Find it in Drafts & Library.'
                : 'Check your Scheduler to manage it.'}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-800">Compose</h2>
              <button
                onClick={() => setShowInspirationPanel(!showInspirationPanel)}
                className="flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-700 bg-violet-50 hover:bg-violet-100 px-3 py-1.5 rounded-lg transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                Import from Inspiration
                {showInspirationPanel ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>

            {showInspirationPanel && (
              <div className="border border-violet-200 bg-violet-50 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-medium text-violet-700">
                    <Sparkles className="w-4 h-4" />
                    From your Inspiration App
                  </div>
                  <button
                    onClick={() => setShowInspirationPanel(false)}
                    className="text-violet-400 hover:text-violet-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-violet-600">
                  Click an idea to add it to your post composer.
                </p>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {inspirationItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleInspirationImport(item)}
                      className="w-full text-left bg-white border border-violet-200 hover:border-violet-400 rounded-lg p-3 transition-colors group"
                    >
                      <div className="font-medium text-sm text-slate-800 group-hover:text-violet-700 mb-1">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 line-clamp-2">{item.content}</div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What do you want to share? ✨"
              className="w-full min-h-48 text-sm text-slate-700 placeholder:text-slate-400 border border-slate-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none leading-relaxed"
            />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 transition-colors">
                  <Image className="w-4 h-4" /> Add Media
                </button>
                <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 transition-colors">
                  <Hash className="w-4 h-4" /> Hashtags
                </button>
              </div>

              <div className="flex items-center gap-2">
                {isOverLimit && (
                  <span className="text-xs text-red-500 font-medium">Over limit</span>
                )}
                <div className="relative w-8 h-8">
                  <svg className="w-8 h-8 -rotate-90" viewBox="0 0 32 32">
                    <circle cx="16" cy="16" r="14" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                    <circle
                      cx="16"
                      cy="16"
                      r="14"
                      fill="none"
                      stroke={isOverLimit ? '#ef4444' : charPercent > 80 ? '#f59e0b' : '#8b5cf6'}
                      strokeWidth="3"
                      strokeDasharray={`${2 * Math.PI * 14}`}
                      strokeDashoffset={`${2 * Math.PI * 14 * (1 - charPercent / 100)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <span className={`text-xs font-mono ${isOverLimit ? 'text-red-500' : 'text-slate-400'}`}>
                  {minCharLimit - content.length}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
            <h3 className="font-semibold text-slate-800 text-sm">When to Post</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setScheduleMode('now')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                  scheduleMode === 'now'
                    ? 'bg-violet-600 text-white border-violet-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Send className="w-4 h-4" /> Post Now
              </button>
              <button
                onClick={() => setScheduleMode('schedule')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                  scheduleMode === 'schedule'
                    ? 'bg-violet-600 text-white border-violet-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Clock className="w-4 h-4" /> Schedule
              </button>
            </div>

            {scheduleMode === 'schedule' && (
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="text-xs text-slate-500 font-medium mb-1.5 block">Date</label>
                  <input
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-medium mb-1.5 block">Time</label>
                  <input
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
            <h3 className="font-semibold text-slate-800 text-sm">Platforms</h3>
            <p className="text-xs text-slate-400">Select where to post</p>
            <div className="space-y-2">
              {platforms.map(({ value, label }) => {
                const selected = selectedPlatforms.includes(value)
                return (
                  <button
                    key={value}
                    onClick={() => togglePlatform(value)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg border text-sm transition-colors ${
                      selected
                        ? 'border-violet-300 bg-violet-50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <PlatformBadge platform={value} />
                    {selected && <CheckCircle2 className="w-4 h-4 text-violet-600" />}
                  </button>
                )
              })}
            </div>
          </div>

          {content && selectedPlatforms.length > 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
              <h3 className="font-semibold text-slate-800 text-sm">Preview</h3>
              <div className="bg-slate-50 rounded-lg p-3">
                <div className="text-xs text-slate-400 mb-2">
                  {selectedPlatforms.map((p) => platformLimits[p]).join(' / ')} char limit
                </div>
                <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap line-clamp-6">
                  {content}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <button
              onClick={handleSchedule}
              disabled={!content || selectedPlatforms.length === 0 || isOverLimit}
              className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl transition-colors text-sm"
            >
              {scheduleMode === 'now' ? (
                <>
                  <Send className="w-4 h-4" /> Publish Now
                </>
              ) : (
                <>
                  <CalendarDays className="w-4 h-4" /> Schedule Post
                </>
              )}
            </button>
            <button
              onClick={handleSaveDraft}
              disabled={!content}
              className="w-full flex items-center justify-center gap-2 border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 font-medium py-2.5 rounded-xl transition-colors text-sm"
            >
              <Save className="w-4 h-4" /> Save as Draft
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
