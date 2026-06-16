'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle, PlusCircle, Users, TrendingUp, UserCheck } from 'lucide-react'
import { accounts } from '@/lib/mock-data'
import type { Platform } from '@/lib/types'

const platformLabels: Record<Platform, string> = {
  instagram: 'Instagram',
  twitter: 'X (Twitter)',
  linkedin: 'LinkedIn',
  tiktok: 'TikTok',
  facebook: 'Facebook',
}

const platformGradients: Record<Platform, string> = {
  instagram: 'from-pink-500 to-purple-600',
  twitter: 'from-slate-700 to-slate-900',
  linkedin: 'from-blue-500 to-blue-700',
  tiktok: 'from-gray-800 to-black',
  facebook: 'from-indigo-500 to-blue-600',
}

const unconnectedPlatforms: Platform[] = ['facebook']

export default function AccountsPage() {
  const [connectingPlatform, setConnectingPlatform] = useState<Platform | null>(null)

  const connectedAccounts = accounts.filter((a) => a.connected)
  const disconnectedAccounts = accounts.filter((a) => !a.connected)

  const handleConnect = (platform: Platform) => {
    setConnectingPlatform(platform)
    setTimeout(() => setConnectingPlatform(null), 2000)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 text-center">
          <div className="text-2xl font-bold text-slate-900">{connectedAccounts.length}</div>
          <div className="text-sm text-slate-500 mt-1 flex items-center justify-center gap-1">
            <UserCheck className="w-4 h-4 text-emerald-500" />
            Connected
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 text-center">
          <div className="text-2xl font-bold text-slate-900">
            {connectedAccounts.reduce((s, a) => s + a.followers, 0).toLocaleString()}
          </div>
          <div className="text-sm text-slate-500 mt-1 flex items-center justify-center gap-1">
            <Users className="w-4 h-4 text-violet-500" />
            Total Followers
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 text-center">
          <div className="text-2xl font-bold text-slate-900">5</div>
          <div className="text-sm text-slate-500 mt-1 flex items-center justify-center gap-1">
            <TrendingUp className="w-4 h-4 text-sky-500" />
            Platforms Available
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-slate-800">Connected Accounts</h2>
        <div className="space-y-3">
          {connectedAccounts.map((account) => (
            <div
              key={account.id}
              className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-4"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${platformGradients[account.platform]} flex items-center justify-center flex-shrink-0`}
              >
                <span className="text-white font-bold text-lg">
                  {platformLabels[account.platform][0]}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-800">{account.displayName}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                </div>
                <div className="text-sm text-slate-500">{account.handle}</div>
                <div className="text-xs text-slate-400 mt-0.5">{platformLabels[account.platform]}</div>
              </div>

              <div className="text-right flex-shrink-0">
                <div className="text-sm font-semibold text-slate-800">
                  {account.followers.toLocaleString()}
                </div>
                <div className="text-xs text-slate-400">followers</div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="text-sm text-slate-500 hover:text-slate-700 border border-slate-200 hover:border-slate-300 px-3 py-1.5 rounded-lg transition-colors">
                  Refresh
                </button>
                <button className="text-sm text-red-500 hover:text-red-700 border border-red-100 hover:border-red-200 px-3 py-1.5 rounded-lg transition-colors">
                  Disconnect
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {disconnectedAccounts.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-base font-semibold text-slate-800">Not Connected</h2>
          <div className="space-y-3">
            {disconnectedAccounts.map((account) => (
              <div
                key={account.id}
                className="bg-white rounded-xl border border-dashed border-slate-300 p-4 flex items-center gap-4"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${platformGradients[account.platform]} opacity-40 flex items-center justify-center flex-shrink-0`}
                >
                  <span className="text-white font-bold text-lg">
                    {platformLabels[account.platform][0]}
                  </span>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-500">{platformLabels[account.platform]}</span>
                    <XCircle className="w-4 h-4 text-slate-300" />
                  </div>
                  <div className="text-sm text-slate-400">Not connected</div>
                </div>

                <button
                  onClick={() => handleConnect(account.platform)}
                  disabled={connectingPlatform === account.platform}
                  className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                >
                  <PlusCircle className="w-4 h-4" />
                  {connectingPlatform === account.platform ? 'Connecting...' : 'Connect'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-slate-800">Add New Platform</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {(Object.keys(platformLabels) as Platform[])
            .filter((p) => !accounts.find((a) => a.platform === p && a.connected))
            .concat([] as Platform[])
            .map((platform) => (
              <button
                key={platform}
                className="bg-white border border-slate-200 hover:border-violet-300 hover:bg-violet-50 rounded-xl p-4 flex items-center gap-3 transition-colors text-left"
              >
                <div
                  className={`w-9 h-9 rounded-lg bg-gradient-to-br ${platformGradients[platform]} flex items-center justify-center flex-shrink-0`}
                >
                  <span className="text-white font-bold">{platformLabels[platform][0]}</span>
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-700">{platformLabels[platform]}</div>
                  <div className="text-xs text-slate-400">Connect account</div>
                </div>
              </button>
            ))}
        </div>
      </div>
    </div>
  )
}
