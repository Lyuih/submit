import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Theme, CalendarView } from '@/types/common'

interface UIStore {
  theme: Theme
  sidebarCollapsed: boolean
  calendarView: CalendarView

  setTheme: (theme: Theme) => void
  toggleSidebar: () => void
  setCalendarView: (view: CalendarView) => void
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      theme: 'system',
      sidebarCollapsed: false,
      calendarView: 'month',

      setTheme: (theme) => set({ theme }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setCalendarView: (view) => set({ calendarView: view }),
    }),
    {
      name: 'ui-storage',
      partialize: (state) => ({
        theme: state.theme,
        sidebarCollapsed: state.sidebarCollapsed,
        calendarView: state.calendarView,
      }),
    }
  )
)
