import { Suspense, useEffect } from 'react'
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

  useEffect(() => {
    initDefaults()
  }, [initDefaults])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar />
      <div className={cn('transition-all duration-200', collapsed ? 'ml-16' : 'ml-60')}>
        <Header />
        <main>
          <Suspense fallback={<div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>}>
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
