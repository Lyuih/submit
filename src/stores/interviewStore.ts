import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Interview, InterviewFormData } from '@/types/interview'
import { generateId } from '@/lib/id'
import { parseISO, isSameDay } from '@/lib/date'

interface InterviewStore {
  interviews: Interview[]

  addInterview: (data: InterviewFormData) => string
  updateInterview: (id: string, data: Partial<InterviewFormData>) => void
  deleteInterview: (id: string) => void
  cancelInterview: (id: string) => void
  completeInterview: (id: string) => void
  rescheduleInterview: (id: string, newDate: string) => void
  getInterviewsByApplication: (applicationId: string) => Interview[]
  getUpcomingInterviews: (from?: Date, to?: Date) => Interview[]
  getInterviewsForDate: (date: Date) => Interview[]
  getInterviewsForDateRange: (start: Date, end: Date) => Interview[]
  deleteInterviewsByApplication: (applicationId: string) => void
}

export const useInterviewStore = create<InterviewStore>()(
  persist(
    (set, get) => ({
      interviews: [],

      addInterview: (data) => {
        const id = generateId()
        const interview: Interview = {
          ...data,
          id,
          created_at: new Date().toISOString(),
        }
        set((s) => ({ interviews: [...s.interviews, interview] }))
        return id
      },

      updateInterview: (id, data) => {
        set((s) => ({
          interviews: s.interviews.map((i) => (i.id === id ? { ...i, ...data } : i)),
        }))
      },

      deleteInterview: (id) => {
        set((s) => ({ interviews: s.interviews.filter((i) => i.id !== id) }))
      },

      cancelInterview: (id) => {
        set((s) => ({
          interviews: s.interviews.map((i) =>
            i.id === id ? { ...i, status: 'cancelled' } : i
          ),
        }))
      },

      completeInterview: (id) => {
        set((s) => ({
          interviews: s.interviews.map((i) =>
            i.id === id ? { ...i, status: 'completed' } : i
          ),
        }))
      },

      rescheduleInterview: (id, newDate) => {
        set((s) => ({
          interviews: s.interviews.map((i) =>
            i.id === id ? { ...i, scheduled_at: newDate, status: 'rescheduled' } : i
          ),
        }))
      },

      getInterviewsByApplication: (applicationId) => {
        return get().interviews.filter((i) => i.application_id === applicationId)
      },

      getUpcomingInterviews: (from, to) => {
        const now = from || new Date()
        return get()
          .interviews
          .filter((i) => {
            if (i.status !== 'scheduled') return false
            const date = parseISO(i.scheduled_at)
            if (to) return date >= now && date <= to
            return date >= now
          })
          .sort((a, b) => new Date(a.scheduled_at).getTime() - new Date(b.scheduled_at).getTime())
      },

      getInterviewsForDate: (date) => {
        return get().interviews.filter((i) => {
          if (i.status === 'cancelled') return false
          return isSameDay(parseISO(i.scheduled_at), date)
        })
      },

      getInterviewsForDateRange: (start, end) => {
        return get().interviews.filter((i) => {
          if (i.status === 'cancelled') return false
          const d = parseISO(i.scheduled_at)
          return d >= start && d <= end
        })
      },

      deleteInterviewsByApplication: (applicationId) => {
        set((s) => ({
          interviews: s.interviews.filter((i) => i.application_id !== applicationId),
        }))
      },
    }),
    {
      name: 'submit-interviews',
      partialize: (state) => ({ interviews: state.interviews }),
    }
  )
)
