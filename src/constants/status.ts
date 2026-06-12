import type { ApplicationStatus } from '@/types/common'

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  pending_feedback: '待反馈',
  in_progress: '流程中',
  terminated: '已终止',
  offer: '已获Offer',
  accepted: '已入职',
  withdrawn: '主动放弃',
}

export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  pending_feedback:
    'bg-amber-500/10 text-amber-400 border-amber-500/20',
  in_progress:
    'bg-blue-400/10 text-blue-400 border-blue-400/20',
  terminated:
    'bg-terra-400/10 text-terra-400 border-terra-400/20',
  offer:
    'bg-sage-400/10 text-sage-400 border-sage-400/20',
  accepted:
    'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
  withdrawn:
    'bg-ink-400/10 text-ink-400 border-ink-400/15',
}

export const TERMINATION_REASON_LABELS = {
  rejected: '被拒',
  ghosted: '默拒/无回复',
  self_withdraw: '主动放弃',
} as const

export const STEP_TYPE_LABELS = {
  screening: '筛选',
  test: '测评',
  interview: '面试',
  hr: 'HR面',
  offer: 'Offer',
} as const

export const STEP_TYPE_COLORS = {
  screening: 'text-ink-400 bg-ink-700/50',
  test: 'text-amber-400 bg-amber-500/10',
  interview: 'text-blue-400 bg-blue-400/10',
  hr: 'text-purple-400 bg-purple-400/10',
  offer: 'text-sage-400 bg-sage-400/10',
} as const
