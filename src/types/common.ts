export type ApplicationSource = 'boss' | 'lagou' | 'official' | 'referral' | 'hunter' | 'other'

export type ApplicationStatus =
  | 'pending_feedback'
  | 'in_progress'
  | 'terminated'
  | 'offer'
  | 'accepted'
  | 'withdrawn'

export type TerminationReason = 'rejected' | 'ghosted' | 'self_withdraw'

export type StepType = 'screening' | 'test' | 'interview' | 'hr' | 'offer'

export type StepResultStatus = 'pending' | 'passed' | 'failed' | 'skipped'

export type InterviewType = 'phone' | 'video' | 'onsite'

export type InterviewStatus = 'scheduled' | 'completed' | 'cancelled' | 'rescheduled'

export type ReviewType = 'preparation' | 'review' | 'general'

export type Theme = 'light' | 'dark' | 'system'

export type CalendarView = 'month' | 'week' | 'day'
