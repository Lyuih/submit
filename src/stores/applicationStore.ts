import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Application, ApplicationFormData, StepResult, StatusHistoryEntry } from '@/types/application'
import type { ApplicationStatus, TerminationReason, StepResultStatus } from '@/types/common'
import { generateId } from '@/lib/id'

interface ApplicationStore {
  applications: Application[]

  addApplication: (data: ApplicationFormData & { template_id?: string; step_results?: StepResult[] }) => string
  updateApplication: (id: string, data: Partial<Application>) => void
  deleteApplication: (id: string) => void
  advanceStep: (id: string, step_order: number, result: StepResultStatus, note?: string) => void
  updateStatus: (id: string, newStatus: ApplicationStatus, reason?: string, terminationReason?: TerminationReason) => void
  getApplicationById: (id: string) => Application | undefined
  getApplicationsByCompany: (companyId: string) => Application[]
  getApplicationsByStatus: (status: ApplicationStatus) => Application[]
  getApplicationStats: () => {
    total: number
    byStatus: Partial<Record<ApplicationStatus, number>>
    offerRate: number
    ghostedRate: number
  }
  deleteApplicationsByCompany: (companyId: string) => void
}

function appendHistory(app: Application, to_status: ApplicationStatus, reason?: string): StatusHistoryEntry[] {
  const entry: StatusHistoryEntry = {
    from_status: app.current_status,
    to_status,
    timestamp: new Date().toISOString(),
    reason,
  }
  return [...(app.status_history || []), entry]
}

export const useApplicationStore = create<ApplicationStore>()(
  persist(
    (set, get) => ({
      applications: [],

      addApplication: (data) => {
        const id = generateId()
        const now = new Date().toISOString()
        const app: Application = {
          ...data,
          id,
          current_status: 'pending_feedback',
          current_step_index: 0,
          step_results: data.step_results || [],
          created_at: now,
          updated_at: now,
        }
        set((s) => ({ applications: [...s.applications, app] }))
        return id
      },

      updateApplication: (id, data) => {
        set((s) => ({
          applications: s.applications.map((a) =>
            a.id === id ? { ...a, ...data, updated_at: new Date().toISOString() } : a
          ),
        }))
      },

      deleteApplication: (id) => {
        set((s) => ({ applications: s.applications.filter((a) => a.id !== id) }))
      },

      advanceStep: (id, step_order, result, note) => {
        set((s) => ({
          applications: s.applications.map((a) => {
            if (a.id !== id) return a
            const now = new Date().toISOString()
            const updatedResults = a.step_results.map((sr) =>
              sr.step_order === step_order
                ? { ...sr, status: result, timestamp: now, note }
                : sr
            )
            // If failed, prompt will be handled by the UI; here we just update the step
            const nextIndex = result === 'passed' ? step_order + 1 : step_order
            const newStatus: ApplicationStatus = result === 'passed'
              ? nextIndex >= a.step_results.length ? 'offer' : 'in_progress'
              : 'terminated'
            const history = appendHistory(a, newStatus, result === 'failed' ? `在"${a.step_results[step_order]?.note || '未知步骤'}"被拒` : undefined)
            return {
              ...a,
              current_step_index: nextIndex,
              step_results: updatedResults,
              current_status: newStatus,
              status_history: history,
              termination_reason: result === 'failed' ? 'rejected' as TerminationReason : a.termination_reason,
              termination_step_index: result === 'failed' ? step_order : a.termination_step_index,
              updated_at: now,
            }
          }),
        }))
      },

      updateStatus: (id, newStatus, reason, terminationReason) => {
        set((s) => ({
          applications: s.applications.map((a) => {
            if (a.id !== id) return a
            const history = appendHistory(a, newStatus, reason)
            return {
              ...a,
              current_status: newStatus,
              status_history: history,
              termination_reason: newStatus === 'terminated' ? terminationReason : a.termination_reason,
              updated_at: new Date().toISOString(),
            }
          }),
        }))
      },

      getApplicationById: (id) => {
        return get().applications.find((a) => a.id === id)
      },

      getApplicationsByCompany: (companyId) => {
        return get().applications.filter((a) => a.company_id === companyId)
      },

      getApplicationsByStatus: (status) => {
        return get().applications.filter((a) => a.current_status === status)
      },

      getApplicationStats: () => {
        const apps = get().applications
        const total = apps.length
        const byStatus: Partial<Record<ApplicationStatus, number>> = {}
        apps.forEach((a) => {
          byStatus[a.current_status] = (byStatus[a.current_status] || 0) + 1
        })
        const offerCount = byStatus.offer || 0
        const acceptedCount = byStatus.accepted || 0
        const terminatedGhosted = apps.filter((a) => a.termination_reason === 'ghosted').length
        return {
          total,
          byStatus,
          offerRate: total > 0 ? ((offerCount + acceptedCount) / total) * 100 : 0,
          ghostedRate: total > 0 ? (terminatedGhosted / total) * 100 : 0,
        }
      },

      deleteApplicationsByCompany: (companyId) => {
        set((s) => ({
          applications: s.applications.filter((a) => a.company_id !== companyId),
        }))
      },
    }),
    {
      name: 'submit-applications',
      partialize: (state) => ({ applications: state.applications }),
    }
  )
)
