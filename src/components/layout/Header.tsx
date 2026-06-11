import { ThemeToggle } from './ThemeToggle'
import { Button } from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function Header() {
  const navigate = useNavigate()

  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 sticky top-0 z-30">
      <div />
      <div className="flex items-center gap-3">
        <Button size="sm" onClick={() => navigate('/applications/new')}>
          <Plus size={16} />
          <span>添加投递</span>
        </Button>
        <ThemeToggle />
      </div>
    </header>
  )
}
