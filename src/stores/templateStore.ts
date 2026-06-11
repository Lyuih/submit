import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ProcessTemplate, TemplateFormData } from '@/types/template'
import { generateId } from '@/lib/id'
import { DEFAULT_TEMPLATES } from '@/constants/defaults'

interface TemplateStore {
  templates: ProcessTemplate[]
  initialized: boolean
  initDefaults: () => void
  addTemplate: (data: TemplateFormData) => string
  updateTemplate: (id: string, data: Partial<TemplateFormData>) => void
  deleteTemplate: (id: string) => void
  setDefaultTemplate: (id: string) => void
  getDefaultTemplate: () => ProcessTemplate | undefined
  getTemplateById: (id: string) => ProcessTemplate | undefined
}

export const useTemplateStore = create<TemplateStore>()(
  persist(
    (set, get) => ({
      templates: [],
      initialized: false,

      initDefaults: () => {
        if (get().initialized) return
        const existing = get().templates
        if (existing.length > 0) {
          set({ initialized: true })
          return
        }
        const defaults = DEFAULT_TEMPLATES.map((t) => ({
          ...t,
          id: generateId(),
        }))
        set({ templates: defaults, initialized: true })
      },

      addTemplate: (data) => {
        const id = generateId()
        const template: ProcessTemplate = { ...data, id }
        set((s) => ({ templates: [...s.templates, template] }))
        return id
      },

      updateTemplate: (id, data) => {
        set((s) => ({
          templates: s.templates.map((t) => (t.id === id ? { ...t, ...data } : t)),
        }))
      },

      deleteTemplate: (id) => {
        set((s) => ({ templates: s.templates.filter((t) => t.id !== id) }))
      },

      setDefaultTemplate: (id) => {
        set((s) => ({
          templates: s.templates.map((t) => ({
            ...t,
            is_default: t.id === id,
          })),
        }))
      },

      getDefaultTemplate: () => {
        return get().templates.find((t) => t.is_default)
      },

      getTemplateById: (id) => {
        return get().templates.find((t) => t.id === id)
      },
    }),
    {
      name: 'submit-templates',
      partialize: (state) => ({ templates: state.templates, initialized: state.initialized }),
    }
  )
)
