'use client'

import { useState } from 'react'
import { TrendingUp, TrendingDown, Eye, Heart, MessageCircle, Share2 } from 'lucide-react'
import PlatformBadge from '@/components/PlatformBadge'
import { platformStats, weeklyStats, posts } from '@/lib/mock-data'
import type { Platform } from '@/lib/types'

const tabs: { label: string; value: Platform | 'all' }[] = [
  { label: 'All Platforms', value: 'all' },
  { label: 'Instagram', value: 'instagram' },
  { label: 'X (Twitter)', value: 'twitter' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'TikTok', value: 'tiktok' },
]

const publishedPosts = posts.filter((p) => p.status === 'published' && p.analytics)

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState<Platform | 'all'>('all')

  const visibleStats =
    activeTab === 'all' ? platformStats : platformStats.filter((s) => s.platform === activeTab)

  const totalFollowers = visibleStats.reduce((sum, s) => sum + s.followers, 0)
  const totalReach = visibleStats.reduce((sum, s) => sum + s.reach, 0)
  const avgEngagement = visibleStats.length
    ? (visibleStats.reduce((sum, s) => sum + s.engagementRate, 0) / visibleStats.length).toFixed(1)
    : '0'

  const totalImpressions = weeklyStats.reduce((sum, s) => sum + s.impressions, 0)
  const totalLikes = publishedPosts.reduce((sum, p) => sum + (p.analytics?.likes ?? 0), 0)
  const totalComments = publishedPosts.reduce((sum, p) => sum + (p.analytics?.comments ?? 0), 0)
  const totalShares = publishedPosts.reduce((sum, p) => sum + (p.analytics?.shares ?? 0), 0)

  const maxReach = Math.max(...platformStats.map((s) => s.reach))

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
              activeTab === tab.value
                ? 'bg-violet-600 text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
            <Eye className="w-4 h-4 text-violet-500" />
            Total Reach
          </div>
          <div className="text-2xl font-bold text-slate-900">{(totalReach / 1000).toFixed(0)}K</div>
          <div className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +4.1% this week
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            Avg Engagement
          </div>
          <div className="text-2xl font-bold text-slate-900">{avgEngagement}%</div>
          <div className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +0.2% this week
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
            <Heart className="w-4 h-4 text-pink-500" />
            Total Likes
          </div>
          <div className="text-2xl font-bold text-slate-900">{totalLikes.toLocaleString()}</div>
          <div className="text-xs text-slate-400 font-medium mt-1">From published posts</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
            <Share2 className="w-4 h-4 text-sky-500" />
            Total Shares
          </div>
          <div className="text-2xl font-bold text-slate-900">{totalShares}</div>
          <div className="text-xs text-slate-400 font-medium mt-1">
            {totalComments} comments
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-semibold text-slate-800">Reach by Platform</h3>
          <div className="space-y-3">
            {platformStats
              .filter((s) => activeTab === 'all' || s.platform === activeTab)
              .sort((a, b) => b.reach - a.reach)
              .map((stat) => (
                <div key={stat.platform}>
                  <div className="flex items-center justify-between mb-1">
                    <PlatformBadge platform={stat.platform} />
                    <span className="text-sm font-medium text-slate-700">
                      {(stat.reach / 1000).toFixed(0)}K
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-violet-500 rounded-full"
                      style={{ width: `${(stat.reach / maxReach) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-semibold text-slate-800">Follower Growth</h3>
          <div className="flex items-end gap-3 h-40">
            {weeklyStats.map((stat, i) => {
              const maxFollowers = Math.max(...weeklyStats.map((s) => s.followers))
              const minFollowers = Math.min(...weeklyStats.map((s) => s.followers))
              const range = maxFollowers - minFollowers
              const heightPct = range > 0 ? ((stat.followers - minFollowers) / range) * 70 + 30 : 50
              const isLatest = i === weeklyStats.length - 1
              return (
                <div key={stat.week} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs text-slate-500">{(stat.followers / 1000).toFixed(1)}K</span>
                  <div className="w-full flex items-end" style={{ height: '100px' }}>
                    <div
                      className={`w-full rounded-t-md ${isLatest ? 'bg-violet-500' : 'bg-violet-200'}`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 text-center">{stat.week.split('–')[0].trim()}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
        <h3 className="font-semibold text-slate-800">Platform Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left py-2 font-medium text-slate-500">Platform</th>
                <th className="text-right py-2 font-medium text-slate-500">Followers</th>
                <th className="text-right py-2 font-medium text-slate-500">Growth</th>
                <th className="text-right py-2 font-medium text-slate-500">Eng. Rate</th>
                <th className="text-right py-2 font-medium text-slate-500">Posts</th>
                <th className="text-right py-2 font-medium text-slate-500">Reach</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {platformStats
                .filter((s) => activeTab === 'all' || s.platform === activeTab)
                .map((stat) => (
                  <tr key={stat.platform} className="hover:bg-slate-50">
                    <td className="py-3">
                      <PlatformBadge platform={stat.platform} />
                    </td>
                    <td className="py-3 text-right font-medium text-slate-800">
                      {stat.followers.toLocaleString()}
                    </td>
                    <td className="py-3 text-right">
                      <span
                        className={`inline-flex items-center gap-0.5 font-medium ${
                          stat.followerGrowth > 0 ? 'text-emerald-600' : 'text-red-500'
                        }`}
                      >
                        {stat.followerGrowth > 0 ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        {stat.followerGrowth}%
                      </span>
                    </td>
                    <td className="py-3 text-right text-slate-700">{stat.engagementRate}%</td>
                    <td className="py-3 text-right text-slate-700">{stat.postsThisMonth}</td>
                    <td className="py-3 text-right text-slate-700">{(stat.reach / 1000).toFixed(0)}K</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
