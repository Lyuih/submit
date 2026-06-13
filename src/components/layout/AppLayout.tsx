import { Suspense, useEffect, useRef } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { useUIStore } from '@/stores/uiStore'
import { useTemplateStore } from '@/stores/templateStore'
import { ToastContainer } from '@/components/ui/Toast'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { cn } from '@/lib/cn'
import { routes } from '@/router'

export function AppLayout() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed)
  const initDefaults = useTemplateStore((s) => s.initDefaults)
  const didInit = useRef(false)

  useEffect(() => {
    if (didInit.current) return
    didInit.current = true
    initDefaults()
  }, [])

  return (
    <div className="min-h-screen bg-ink-50 dark:bg-ink-900 text-ink-900 dark:text-ink-100">
      <Sidebar />
      <div className={cn('transition-all duration-300', collapsed ? 'ml-[68px]' : 'ml-60')}>
        <Header />
        <main>
          <Suspense fallback={
            <div className="flex justify-center py-20">
              <div className="flex flex-col items-center gap-4">
                <LoadingSpinner size="lg" />
                <p className="text-sm text-ink-500 dark:text-ink-400">加载中...</p>
              </div>
            </div>
          }>
            <Routes>
              {routes.map((r) => (
                <Route key={r.path} path={r.path} element={<r.element />} />
              ))}
            </Routes>
          </Suspense>
        </main>
      </div>
      <ToastContainer />
    </div>
  )
}
