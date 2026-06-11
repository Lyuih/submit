import { cn } from '@/lib/cn'
import type { HTMLAttributes } from 'react'

export function Card({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-xl border bg-white dark:bg-gray-900 dark:border-gray-800 shadow-sm',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
