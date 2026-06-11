import type { ReviewType } from './common'

export interface ReviewNote {
  id: string
  application_id: string
  interview_id?: string
  type: ReviewType
  content: string
  created_at: string
}

export type ReviewFormData = Omit<ReviewNote, 'id' | 'created_at'>
