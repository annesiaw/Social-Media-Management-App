import Link from 'next/link'
import { Users, Eye, TrendingUp, Send, ArrowRight, CalendarDays } from 'lucide-react'
import StatsCard from '@/components/StatsCard'
import PostCard from '@/components/PostCard'
import PlatformBadge from '@/components/PlatformBadge'
import { posts, weeklyStats, platformStats } from '@/lib/mock-data'

const scheduledPosts = posts.filter((p) => p.status === 'scheduled').slice(0, 3)
const publishedPosts = posts.filter((p) => p.status === 'published')

export default function DashboardPage() {
  const totalFollowers = platformStats.reduce((sum, s) => sum + s.followers, 0)
  const avgEngagement = (
    platformStats.reduce((sum, s) => sum + s.engagementRate, 0) / platformStats.length
  ).toFixed(1)
  const latestWeek = weeklyStats[weeklyStats.length - 1]
  const prevWeek = weeklyStats[weeklyStats.length - 2]
  const followerGrowthPct = (((latestWeek.followers - prevWeek.followers) / prevWeek.followers) * 100).toFixed(1)

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          label="Total Followers"
          value={totalFollowers.toLocaleString()}
          change={parseFloat(followerGrowthPct)}
          icon={<Users className="w-4 h-4 text-violet-500" />}
          accentColor="bg-violet-500"
        />
        <StatsCard
          label="Total Reach"
          value={`${(latestWeek.reach / 1000).toFixed(0)}K`}
          change={-3.7}
          icon={<Eye className="w-4 h-4 text-sky-500" />}
          accentColor="bg-sky-500"
        />
        <StatsCard
          label="Avg Engagement"
          value={`${avgEngagement}%`}
          change={0.2}
          icon={<TrendingUp className="w-4 h-4 text-emerald-500" />}
          accentColor="bg-emerald-500"
        />
        <StatsCard
          label="Posts This Month"
          value={posts.filter((p) => p.status === 'published').length + posts.filter((p) => p.status === 'scheduled').length}
          change={12.5}
          icon={<Send className="w-4 h-4 text-amber-500" />}
          accentColor="bg-amber-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-800">Upcoming Posts</h2>
            <Link
              href="/scheduler"
              className="text-sm text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {scheduledPosts.map((post) => (
              <PostCard key={post.id} post={post} compact />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-base font-semibold text-slate-800">Platform Breakdown</h2>
          <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
            {platformStats.map((stat) => (
              <div key={stat.platform} className="p-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <PlatformBadge platform={stat.platform} />
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-slate-800">
                    {stat.followers >= 1000 ? `${(stat.followers / 1000).toFixed(1)}K` : stat.followers}
                  </div>
                  <div
                    className={`text-xs font-medium ${
                      stat.followerGrowth > 0 ? 'text-emerald-600' : 'text-red-500'
                    }`}
                  >
                    +{stat.followerGrowth}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-800">Weekly Reach</h2>
          <span className="text-xs text-slate-400">Last 4 weeks</span>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-end gap-3 h-32">
            {weeklyStats.map((stat, i) => {
              const maxReach = Math.max(...weeklyStats.map((s) => s.reach))
              const heightPct = (stat.reach / maxReach) * 100
              const isLatest = i === weeklyStats.length - 1
              return (
                <div key={stat.week} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-xs text-slate-500 font-medium">
                    {(stat.reach / 1000).toFixed(0)}K
                  </span>
                  <div className="w-full flex items-end" style={{ height: '80px' }}>
                    <div
                      className={`w-full rounded-t-md transition-all ${
                        isLatest ? 'bg-violet-500' : 'bg-violet-200'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 text-center leading-tight">{stat.week.split('–')[0].trim()}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {publishedPosts.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-800">Top Performing Posts</h2>
            <Link
              href="/analytics"
              className="text-sm text-violet-600 hover:text-violet-700 font-medium flex items-center gap-1"
            >
              Full analytics <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {publishedPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl border border-slate-200 p-4">
                <p className="text-sm text-slate-700 line-clamp-2 mb-3">{post.content}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.platforms.map((p) => (
                    <PlatformBadge key={p} platform={p} />
                  ))}
                </div>
                {post.analytics && (
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
                    <div className="text-center">
                      <div className="text-sm font-bold text-slate-800">
                        {(post.analytics.impressions / 1000).toFixed(1)}K
                      </div>
                      <div className="text-xs text-slate-400">Impressions</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-slate-800">
                        {post.analytics.likes.toLocaleString()}
                      </div>
                      <div className="text-xs text-slate-400">Likes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-bold text-slate-800">
                        {post.analytics.shares}
                      </div>
                      <div className="text-xs text-slate-400">Shares</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-violet-50 border border-violet-200 rounded-xl p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center">
            <CalendarDays className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-semibold text-slate-800">Ready to schedule more posts?</div>
            <div className="text-sm text-slate-500">You have 4 posts scheduled this week.</div>
          </div>
        </div>
        <Link
          href="/create"
          className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors flex-shrink-0"
        >
          Create Post
        </Link>
      </div>
    </div>
  )
}
