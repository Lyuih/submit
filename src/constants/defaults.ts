import type { ProcessTemplate } from '@/types/template'

export const DEFAULT_TEMPLATES: Omit<ProcessTemplate, 'id'>[] = [
  {
    name: '标准大厂流程',
    is_default: true,
    steps: [
      { order: 0, name: '简历筛选', type: 'screening' },
      { order: 1, name: '测评/笔试', type: 'test' },
      { order: 2, name: '一面（技术）', type: 'interview' },
      { order: 3, name: '二面（技术）', type: 'interview' },
      { order: 4, name: '三面/交叉面', type: 'interview' },
      { order: 5, name: 'HR面', type: 'hr' },
      { order: 6, name: 'Offer', type: 'offer' },
    ],
  },
  {
    name: '中小公司流程',
    is_default: false,
    steps: [
      { order: 0, name: '简历筛选', type: 'screening' },
      { order: 1, name: '笔试', type: 'test' },
      { order: 2, name: '一面（技术）', type: 'interview' },
      { order: 3, name: '二面/终面', type: 'interview' },
      { order: 4, name: 'HR面', type: 'hr' },
      { order: 5, name: 'Offer', type: 'offer' },
    ],
  },
  {
    name: '外企流程',
    is_default: false,
    steps: [
      { order: 0, name: '简历筛选', type: 'screening' },
      { order: 1, name: 'Online Assessment', type: 'test' },
      { order: 2, name: 'Phone Screen', type: 'interview' },
      { order: 3, name: 'On-site (1)', type: 'interview' },
      { order: 4, name: 'On-site (2)', type: 'interview' },
      { order: 5, name: 'Hiring Manager', type: 'interview' },
      { order: 6, name: 'HR Chat', type: 'hr' },
      { order: 7, name: 'Offer', type: 'offer' },
    ],
  },
]

export const DEFAULT_REMINDER_MINUTES = 30
export const DEFAULT_INTERVIEW_DURATION = 60
export const INTERVIEW_TYPE_LABELS = {
  phone: '电话面试',
  video: '视频面试',
  onsite: '现场面试',
} as const
