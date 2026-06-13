import { useEffect, useState } from 'react'
import { cn } from '@/lib/cn'
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react'
import { create } from 'zustand'

type ToastType = 'success' | 'error' | 'info'

interface ToastItem {
  id: string
  type: ToastType
  message: string
}

interface ToastStore {
  toasts: ToastItem[]
  addToast: (type: ToastType, message: string) => void
  removeToast: (id: string) => void
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  addToast: (type, message) => {
    const id = Math.random().toString(36).slice(2)
    set((s) => ({ toasts: [...s.toasts, { id, type, message }] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
    }, 4000)
  },
  removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))

export const toast = {
  success: (msg: string) => useToastStore.getState().addToast('success', msg),
  error: (msg: string) => useToastStore.getState().addToast('error', msg),
  info: (msg: string) => useToastStore.getState().addToast('info', msg),
}

const icons = {
  success: CheckCircle,
  error: XCircle,
  info: AlertCircle,
}

const styles: Record<ToastType, string> = {
  success: 'border-sage-300 bg-white dark:border-sage-400/30 dark:bg-ink-800/95',
  error: 'border-terra-300 bg-white dark:border-terra-400/30 dark:bg-ink-800/95',
  info: 'border-blue-300 bg-white dark:border-blue-400/30 dark:bg-ink-800/95',
}

const iconColors: Record<ToastType, string> = {
  success: 'text-sage-400',
  error: 'text-terra-400',
  info: 'text-blue-400',
}

export function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts)
  const removeToast = useToastStore((s) => s.removeToast)
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])
  if (!mounted) return null

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
      {toasts.map((t) => {
        const Icon = icons[t.type]
        return (
          <div
            key={t.id}
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl dark:shadow-2xl backdrop-blur-xl min-w-[300px]',
              'animate-[slide-in-right_0.3s_ease-out]',
              styles[t.type]
            )}
          >
            <Icon className={cn('h-4 w-4 shrink-0', iconColors[t.type])} />
            <p className="text-sm flex-1 text-ink-900 dark:text-ink-100">{t.message}</p>
            <button onClick={() => removeToast(t.id)} className="text-ink-400 dark:text-ink-500 hover:text-ink-600 dark:hover:text-ink-300 cursor-pointer transition-colors">
              <X size={14} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
