import { cn } from '@/lib/cn'
import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
}

export function Card({ className, hover, children, ...props }: CardProps) {
  return (
    <div
      className={cn('surface', hover && 'surface-hover', className)}
      {...props}
    >
      {children}
    </div>
  )
}
