import type { StepType } from './common'

export interface ProcessStep {
  order: number
  name: string
  type: StepType
}

export interface ProcessTemplate {
  id: string
  name: string
  steps: ProcessStep[]
  is_default: boolean
}

export type TemplateFormData = Omit<ProcessTemplate, 'id'>
