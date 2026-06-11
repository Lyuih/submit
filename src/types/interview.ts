import type { InterviewType, InterviewStatus } from './common'

export interface Interview {
  id: string
  application_id: string
  step_order: number
  scheduled_at: string
  duration_minutes?: number
  type: InterviewType
  location_or_link?: string
  contact_person?: string
  notes?: string
  status: InterviewStatus
  reminder_enabled: boolean
  reminder_minutes_before: number
  created_at: string
}

export type InterviewFormData = Omit<Interview, 'id' | 'created_at'>
