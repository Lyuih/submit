import { useUIStore } from '@/stores/uiStore'
import type { Theme } from '@/types/common'
import { Sun, Moon, Monitor } from 'lucide-react'
import { cn } from '@/lib/cn'

const themes: { key: Theme; icon: typeof Sun; label: string }[] = [
  { key: 'light', icon: Sun, label: '浅色' },
  { key: 'dark', icon: Moon, label: '深色' },
  { key: 'system', icon: Monitor, label: '跟随系统' },
]

export function ThemeToggle() {
  const current = useUIStore((s) => s.theme)
  const setTheme = useUIStore((s) => s.setTheme)

  const cycle = () => {
    const idx = themes.findIndex((t) => t.key === current)
    setTheme(themes[(idx + 1) % themes.length].key)
  }

  const Icon = themes.find((t) => t.key === current)?.icon ?? Monitor

  return (
    <button
      onClick={cycle}
      className="p-2 rounded-lg text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
      title={`当前: ${themes.find((t) => t.key === current)?.label}`}
    >
      <Icon size={18} />
    </button>
  )
}
