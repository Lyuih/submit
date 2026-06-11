import type { ApplicationSource } from '@/types/common'
import { SOURCE_LABELS } from '@/constants/sources'
import { Badge } from '@/components/ui/Badge'

const sourceColors: Record<ApplicationSource, string> = {
  boss: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
  lagou: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
  official: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  referral: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  hunter: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
  other: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
}

export function SourceBadge({ source }: { source: ApplicationSource }) {
  return (
    <Badge color={sourceColors[source]}>
      {SOURCE_LABELS[source]}
    </Badge>
  )
}
