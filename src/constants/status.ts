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
    'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
  in_progress:
    'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-400/10 dark:text-blue-400 dark:border-blue-400/20',
  terminated:
    'bg-terra-50 text-terra-600 border-terra-200 dark:bg-terra-400/10 dark:text-terra-400 dark:border-terra-400/20',
  offer:
    'bg-sage-50 text-sage-600 border-sage-200 dark:bg-sage-400/10 dark:text-sage-400 dark:border-sage-400/20',
  accepted:
    'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-400 dark:border-emerald-400/20',
  withdrawn:
    'bg-ink-100 text-ink-600 border-ink-300 dark:bg-ink-400/10 dark:text-ink-400 dark:border-ink-400/15',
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
  screening: 'text-ink-500 dark:text-ink-400 bg-ink-100 dark:bg-ink-700/50',
  test: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10',
  interview: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-400/10',
  hr: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-400/10',
  offer: 'text-sage-600 dark:text-sage-400 bg-sage-50 dark:bg-sage-400/10',
} as const
