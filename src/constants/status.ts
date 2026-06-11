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
  pending_feedback: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  in_progress: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  terminated: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  offer: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  accepted: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  withdrawn: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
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
  screening: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  test: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  interview: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  hr: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  offer: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
} as const
