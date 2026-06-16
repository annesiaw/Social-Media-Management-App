import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface StatsCardProps {
  label: string
  value: string | number
  change?: number
  period?: string
  icon?: React.ReactNode
  accentColor?: string
}

export default function StatsCard({
  label,
  value,
  change,
  period = 'vs last week',
  icon,
  accentColor = 'bg-violet-500',
}: StatsCardProps) {
  const isPositive = change !== undefined && change > 0
  const isNegative = change !== undefined && change < 0
  const isNeutral = change === undefined || change === 0

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        {icon && (
          <div className={`w-9 h-9 rounded-lg ${accentColor} bg-opacity-10 flex items-center justify-center`}>
            <div className={`text-${accentColor.replace('bg-', '')}`}>{icon}</div>
          </div>
        )}
      </div>
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      {change !== undefined && (
        <div className="flex items-center gap-1 text-xs">
          {isPositive && <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />}
          {isNegative && <TrendingDown className="w-3.5 h-3.5 text-red-500" />}
          {isNeutral && <Minus className="w-3.5 h-3.5 text-slate-400" />}
          <span className={isPositive ? 'text-emerald-600' : isNegative ? 'text-red-600' : 'text-slate-400'}>
            {isPositive ? '+' : ''}{change}%
          </span>
          <span className="text-slate-400">{period}</span>
        </div>
      )}
    </div>
  )
}
