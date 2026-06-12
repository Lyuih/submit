import type { ApplicationSource } from '@/types/common'
import { SOURCE_LABELS } from '@/constants/sources'
import { Badge } from '@/components/ui/Badge'

const sourceColors: Record<ApplicationSource, string> = {
  boss: 'bg-teal-400/10 text-teal-400 border-teal-400/20',
  lagou: 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20',
  official: 'bg-indigo-400/10 text-indigo-400 border-indigo-400/20',
  referral: 'bg-amber-400/10 text-amber-400 border-amber-400/20',
  hunter: 'bg-pink-400/10 text-pink-400 border-pink-400/20',
  other: 'bg-ink-400/10 text-ink-400 border-ink-400/15',
}

export function SourceBadge({ source }: { source: ApplicationSource }) {
  return (
    <Badge color={sourceColors[source]}>
      {SOURCE_LABELS[source]}
    </Badge>
  )
}
