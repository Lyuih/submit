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
        <div key={i} className="relative flex gap-3 pb-4 last:pb-0">
          {/* Timeline line */}
          {i < entries.length - 1 && (
            <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
          )}
          {/* Dot */}
          <div className={cn(
            'w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5',
            i === 0
              ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
          )}>
            {i === 0 ? <Clock size={12} /> : <ArrowRight size={12} />}
          </div>
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {entry.from_status === '__created__'
                  ? '开始投递'
                  : `${STATUS_LABELS[entry.from_status]} → ${STATUS_LABELS[entry.to_status]}`
                }
              </span>
            </div>
            {entry.reason && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{entry.reason}</p>
            )}
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              {formatDateTime(entry.timestamp)}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
