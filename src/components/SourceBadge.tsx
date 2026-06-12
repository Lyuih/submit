import type { ApplicationSource } from '@/types/common'
import { SOURCE_LABELS } from '@/constants/sources'
import { Badge } from '@/components/ui/Badge'

const sourceColors: Record<ApplicationSource, string> = {
  boss: 'bg-teal-50 text-teal-600 border-teal-200 dark:bg-teal-400/10 dark:text-teal-400 dark:border-teal-400/20',
  lagou: 'bg-cyan-50 text-cyan-600 border-cyan-200 dark:bg-cyan-400/10 dark:text-cyan-400 dark:border-cyan-400/20',
  official: 'bg-indigo-50 text-indigo-600 border-indigo-200 dark:bg-indigo-400/10 dark:text-indigo-400 dark:border-indigo-400/20',
  referral: 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-400/10 dark:text-amber-400 dark:border-amber-400/20',
  hunter: 'bg-pink-50 text-pink-600 border-pink-200 dark:bg-pink-400/10 dark:text-pink-400 dark:border-pink-400/20',
  other: 'bg-ink-50 text-ink-600 border-ink-200 dark:bg-ink-400/10 dark:text-ink-400 dark:border-ink-400/15',
}

export function SourceBadge({ source }: { source: ApplicationSource }) {
  return (
    <Badge color={sourceColors[source]}>
      {SOURCE_LABELS[source]}
    </Badge>
  )
}
