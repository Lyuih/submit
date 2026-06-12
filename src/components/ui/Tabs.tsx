import { cn } from '@/lib/cn'

interface Tab {
  key: string
  label: string
}

interface TabsProps {
  tabs: Tab[]
  activeKey: string
  onChange: (key: string) => void
}

export function Tabs({ tabs, activeKey, onChange }: TabsProps) {
  return (
    <div className="flex gap-1 rounded-xl bg-ink-100 dark:bg-ink-800/80 border border-black/[0.04] dark:border-white/[0.04] p-1">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={cn(
            'flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer',
            activeKey === tab.key
              ? 'bg-white dark:bg-ink-700 text-ink-900 dark:text-ink-100 shadow-sm'
              : 'text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200'
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
