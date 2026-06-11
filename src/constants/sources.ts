import type { ApplicationSource } from '@/types/common'

export const SOURCE_LABELS: Record<ApplicationSource, string> = {
  boss: 'BOSS直聘',
  lagou: '拉勾',
  official: '官网',
  referral: '内推',
  hunter: '猎头',
  other: '其他',
}

export const SOURCE_OPTIONS = Object.entries(SOURCE_LABELS).map(([value, label]) => ({
  value: value as ApplicationSource,
  label,
}))
