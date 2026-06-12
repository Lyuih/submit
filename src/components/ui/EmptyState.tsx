import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center py-20 text-center ${className || ''}`}>
      {icon && (
        <div className="mb-6 text-ink-300 dark:text-ink-600">
          {icon}
        </div>
      )}
      <h3
        className="text-lg font-bold text-ink-800 dark:text-ink-200"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {title}
      </h3>
      {description && (
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-400 max-w-sm">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
