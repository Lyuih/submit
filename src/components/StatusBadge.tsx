import type { ApplicationStatus } from '@/types/common'
import { STATUS_LABELS, STATUS_COLORS } from '@/constants/status'
import { Badge } from '@/components/ui/Badge'

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <Badge color={STATUS_COLORS[status]}>
      {STATUS_LABELS[status]}
    </Badge>
  )
}
