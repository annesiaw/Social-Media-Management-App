export type Platform = 'instagram' | 'twitter' | 'linkedin' | 'tiktok' | 'facebook'

export type PostStatus = 'draft' | 'scheduled' | 'published' | 'failed'

export interface SocialAccount {
  id: string
  platform: Platform
  handle: string
  displayName: string
  followers: number
  following: number
  connected: boolean
  profileColor: string
}

export interface Post {
  id: string
  content: string
  platforms: Platform[]
  scheduledAt: string | null
  status: PostStatus
  mediaUrls: string[]
  tags: string[]
  createdAt: string
  analytics?: PostAnalytics
}

export interface PostAnalytics {
  impressions: number
  engagements: number
  clicks: number
  likes: number
  comments: number
  shares: number
}

export interface WeeklyStat {
  week: string
  followers: number
  engagement: number
  reach: number
  impressions: number
}

export interface PlatformStat {
  platform: Platform
  followers: number
  followerGrowth: number
  engagementRate: number
  postsThisMonth: number
  reach: number
}

export interface InspirationItem {
  id: string
  title: string
  content: string
  tags: string[]
  source?: string
  createdAt: string
}
