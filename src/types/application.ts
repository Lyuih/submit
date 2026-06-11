import type { ApplicationStatus, TerminationReason, StepResultStatus } from './common'

export interface StepResult {
  step_order: number
  status: StepResultStatus
  timestamp?: string
  note?: string
}

export interface StatusHistoryEntry {
  from_status: ApplicationStatus
  to_status: ApplicationStatus
  timestamp: string
  reason?: string
  note?: string
}

export interface Application {
  id: string
  company_id: string
  position: string
  source: 'boss' | 'lagou' | 'official' | 'referral' | 'hunter' | 'other'
  resume_version?: string
  salary_expectation?: string
  jd_url?: string
  referrer?: string
  current_status: ApplicationStatus
  template_id?: string
  current_step_index: number
  step_results: StepResult[]
  status_history?: StatusHistoryEntry[]
  termination_reason?: TerminationReason
  termination_step_index?: number
  notes?: string
  created_at: string
  updated_at: string
}

export type ApplicationFormData = Omit<
  Application,
  'id' | 'created_at' | 'updated_at' | 'current_step_index' | 'step_results' | 'current_status'
>
