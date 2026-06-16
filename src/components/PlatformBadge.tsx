import type { Platform } from '@/lib/types'

const platformConfig: Record<Platform, { label: string; bg: string; text: string; dot: string }> = {
  instagram: { label: 'Instagram', bg: 'bg-pink-100', text: 'text-pink-700', dot: 'bg-pink-500' },
  twitter: { label: 'X (Twitter)', bg: 'bg-slate-100', text: 'text-slate-700', dot: 'bg-slate-800' },
  linkedin: { label: 'LinkedIn', bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-600' },
  tiktok: { label: 'TikTok', bg: 'bg-gray-100', text: 'text-gray-800', dot: 'bg-gray-900' },
  facebook: { label: 'Facebook', bg: 'bg-indigo-100', text: 'text-indigo-700', dot: 'bg-indigo-600' },
}

interface PlatformBadgeProps {
  platform: Platform
  size?: 'sm' | 'md'
}

export default function PlatformBadge({ platform, size = 'sm' }: PlatformBadgeProps) {
  const config = platformConfig[platform]
  const padding = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-medium ${config.bg} ${config.text} ${padding}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  )
}
