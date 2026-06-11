import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Company, CompanyFormData } from '@/types/company'
import { generateId } from '@/lib/id'

interface CompanyStore {
  companies: Company[]
  addCompany: (data: CompanyFormData) => string
  updateCompany: (id: string, data: Partial<CompanyFormData>) => void
  deleteCompany: (id: string) => void
  getCompanyById: (id: string) => Company | undefined
}

export const useCompanyStore = create<CompanyStore>()(
  persist(
    (set, get) => ({
      companies: [],

      addCompany: (data) => {
        const id = generateId()
        const now = new Date().toISOString()
        const company: Company = {
          ...data,
          id,
          created_at: now,
          updated_at: now,
        }
        set((s) => ({ companies: [...s.companies, company] }))
        return id
      },

      updateCompany: (id, data) => {
        set((s) => ({
          companies: s.companies.map((c) =>
            c.id === id ? { ...c, ...data, updated_at: new Date().toISOString() } : c
          ),
        }))
      },

      deleteCompany: (id) => {
        set((s) => ({ companies: s.companies.filter((c) => c.id !== id) }))
      },

      getCompanyById: (id) => {
        return get().companies.find((c) => c.id === id)
      },
    }),
    {
      name: 'submit-companies',
      partialize: (state) => ({ companies: state.companies }),
    }
  )
)
