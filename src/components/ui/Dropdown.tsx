import { useState, useRef, useEffect, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface DropdownProps {
  trigger: ReactNode
  children: ReactNode
  align?: 'left' | 'right'
}

export function Dropdown({ trigger, children, align = 'right' }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <div onClick={() => setOpen(!open)} className="cursor-pointer">
        {trigger}
      </div>
      {open && (
        <div
          className={cn(
            'absolute top-full mt-2 min-w-[180px] rounded-xl border border-black/[0.04] dark:border-white/[0.04] bg-white dark:bg-ink-800 shadow-xl dark:shadow-2xl dark:shadow-black/50 backdrop-blur-xl py-1 z-50',
            'animate-[fade-in-up_0.15s_ease-out]',
            align === 'right' ? 'right-0' : 'left-0'
          )}
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  )
}

export function DropdownItem({
  children,
  onClick,
  danger,
}: {
  children: ReactNode
  onClick?: () => void
  danger?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer',
        danger
          ? 'text-terra-400 hover:bg-terra-500/10'
          : 'text-ink-700 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-700/50 hover:text-ink-900 dark:hover:text-ink-100'
      )}
    >
      {children}
    </button>
  )
}
