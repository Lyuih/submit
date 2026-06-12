import type { StatusHistoryEntry } from '@/types/application'
import { STATUS_LABELS } from '@/constants/status'
import { formatDateTime } from '@/lib/date'
import { cn } from '@/lib/cn'
import { ArrowRight, Clock } from 'lucide-react'

interface StatusTimelineProps {
  history: StatusHistoryEntry[]
  createdAt: string
}

export function StatusTimeline({ history, createdAt }: StatusTimelineProps) {
  const entries = [
    {
      from_status: '__created__' as const,
      to_status: 'pending_feedback' as const,
      timestamp: createdAt,
      reason: '创建投递记录',
    },
    ...history,
  ]

  return (
    <div className="space-y-0">
      {entries.map((entry, i) => (
        <div key={i} className="relative flex gap-4 pb-5 last:pb-0 group">
          {i < entries.length - 1 && (
            <div className="absolute left-[13px] top-8 bottom-0 w-px bg-black/[0.06] dark:bg-white/[0.04]" />
          )}
          <div className={cn(
            'w-[28px] h-[28px] rounded-full flex items-center justify-center shrink-0 border',
            i === 0
              ? 'bg-accent-50 dark:bg-accent-500/10 border-accent-200 dark:border-accent-500/20 text-accent-500 dark:text-accent-400'
              : 'bg-ink-50 dark:bg-ink-700/50 border-black/[0.06] dark:border-white/[0.04] text-ink-500 dark:text-ink-400'
          )}>
            {i === 0 ? <Clock size={12} /> : <ArrowRight size={12} />}
          </div>
          <div className="flex-1 min-w-0 pt-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium text-ink-900 dark:text-ink-100">
                {entry.from_status === '__created__'
                  ? '开始投递'
                  : `${STATUS_LABELS[entry.from_status]} → ${STATUS_LABELS[entry.to_status]}`
                }
              </span>
            </div>
            {entry.reason && (
              <p className="text-xs text-ink-500 mt-1">{entry.reason}</p>
            )}
            <p className="text-[11px] text-ink-400 dark:text-ink-600 mt-1">{formatDateTime(entry.timestamp)}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
