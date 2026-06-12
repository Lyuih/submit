import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-accent-500 text-white hover:bg-accent-600 active:bg-accent-700 ' +
    'shadow-lg shadow-accent-500/15 transition-all duration-200 ' +
    'dark:bg-accent-500 dark:hover:bg-accent-400 dark:active:bg-accent-600 dark:shadow-accent-500/20 dark:hover:shadow-accent-500/30',
  secondary:
    'bg-ink-100 text-ink-800 hover:bg-ink-200 border border-black/5 ' +
    'dark:bg-ink-700 dark:text-ink-200 dark:hover:bg-ink-600 dark:hover:text-ink-100 dark:border-white/5 dark:hover:border-white/10',
  danger:
    'bg-terra-500 text-white hover:bg-terra-600 active:bg-terra-700 ' +
    'shadow-lg shadow-terra-500/15 transition-all duration-200 ' +
    'dark:bg-terra-600 dark:hover:bg-terra-500 dark:active:bg-terra-700 dark:shadow-terra-600/20',
  ghost:
    'text-ink-600 hover:text-ink-900 hover:bg-ink-100 ' +
    'dark:text-ink-400 dark:hover:text-ink-200 dark:hover:bg-ink-700/50',
  outline:
    'border border-black/10 text-ink-700 hover:text-ink-900 hover:bg-ink-50 hover:border-black/15 ' +
    'dark:border-white/10 dark:text-ink-300 dark:hover:text-ink-100 dark:hover:bg-ink-700/50 dark:hover:border-white/15',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
  md: 'px-4 py-2.5 text-sm rounded-xl gap-1.5',
  lg: 'px-6 py-3 text-base rounded-xl gap-2',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium transition-all duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-ink-900',
          'disabled:opacity-40 disabled:pointer-events-none',
          'active:scale-[0.98]',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
