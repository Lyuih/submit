import { ThemeToggle } from './ThemeToggle'
import { Button } from '@/components/ui/Button'
import { Plus, Sparkles } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/': '仪表盘',
  '/applications': '投递记录',
  '/calendar': '面试日历',
  '/companies': '公司',
  '/settings': '设置',
}

export function Header() {
  const navigate = useNavigate()
  const location = useLocation()

  const title = Object.entries(pageTitles).find(([path]) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)
  )?.[1]

  return (
    <header className="h-16 bg-white/80 dark:bg-ink-900/80 backdrop-blur-xl border-b border-black/[0.04] dark:border-white/[0.04] flex items-center justify-between px-6 sticky top-0 z-30">
      <div>
        {title && (
          <h1
            className="text-lg font-bold tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {title}
          </h1>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Button size="sm" onClick={() => navigate('/applications/new')}>
          <Plus size={15} />
          <span>添加投递</span>
        </Button>
        <ThemeToggle />
      </div>
    </header>
  )
}
