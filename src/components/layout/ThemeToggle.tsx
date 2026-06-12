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
      className="p-2 rounded-xl text-ink-500 dark:text-ink-400 hover:text-ink-700 dark:hover:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-700/50 transition-all duration-200 cursor-pointer"
      title={`当前: ${themes.find((t) => t.key === current)?.label}`}
    >
      <Icon size={17} />
    </button>
  )
}
