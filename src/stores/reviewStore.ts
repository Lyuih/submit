import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ReviewNote, ReviewFormData } from '@/types/review'
import { generateId } from '@/lib/id'

interface ReviewStore {
  reviews: ReviewNote[]

  addReview: (data: ReviewFormData) => string
  updateReview: (id: string, content: string) => void
  deleteReview: (id: string) => void
  getReviewsByApplication: (applicationId: string) => ReviewNote[]
  getReviewsByInterview: (interviewId: string) => ReviewNote[]
  deleteReviewsByApplication: (applicationId: string) => void
}

export const useReviewStore = create<ReviewStore>()(
  persist(
    (set, get) => ({
      reviews: [],

      addReview: (data) => {
        const id = generateId()
        const review: ReviewNote = {
          ...data,
          id,
          created_at: new Date().toISOString(),
        }
        set((s) => ({ reviews: [...s.reviews, review] }))
        return id
      },

      updateReview: (id, content) => {
        set((s) => ({
          reviews: s.reviews.map((r) => (r.id === id ? { ...r, content } : r)),
        }))
      },

      deleteReview: (id) => {
        set((s) => ({ reviews: s.reviews.filter((r) => r.id !== id) }))
      },

      getReviewsByApplication: (applicationId) => {
        return get().reviews.filter((r) => r.application_id === applicationId)
      },

      getReviewsByInterview: (interviewId) => {
        return get().reviews.filter((r) => r.interview_id === interviewId)
      },

      deleteReviewsByApplication: (applicationId) => {
        set((s) => ({
          reviews: s.reviews.filter((r) => r.application_id !== applicationId),
        }))
      },
    }),
    {
      name: 'submit-reviews',
      partialize: (state) => ({ reviews: state.reviews }),
    }
  )
)
