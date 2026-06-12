import { cn } from '@/lib/cn'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'rounded-xl overflow-hidden relative',
        'bg-ink-100 dark:bg-ink-800',
        'after:absolute after:inset-0 after:translate-x-[-100%]',
        'after:bg-gradient-to-r after:from-transparent after:via-white/[0.03] after:to-transparent',
        'after:animate-[shimmer_2s_infinite]',
        className
      )}
    />
  )
}
