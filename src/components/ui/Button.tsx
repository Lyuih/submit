import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg'

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-accent-500 text-white hover:bg-accent-400 active:bg-accent-600 ' +
    'shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30 ' +
    'transition-all duration-200',
  secondary:
    'bg-ink-700 text-ink-200 hover:bg-ink-600 hover:text-ink-100 ' +
    'border border-white/5 hover:border-white/10',
  danger:
    'bg-terra-600 text-white hover:bg-terra-500 active:bg-terra-700 ' +
    'shadow-lg shadow-terra-600/20 transition-all duration-200',
  ghost:
    'text-ink-400 hover:text-ink-200 hover:bg-ink-700/50',
  outline:
    'border border-white/10 text-ink-300 hover:text-ink-100 hover:bg-ink-700/50 hover:border-white/15',
}

const lightStyles: Record<ButtonVariant, string> = {
  primary:
    'light:bg-amber-600 light:hover:bg-amber-500 light:text-white ' +
    'light:shadow-lg light:shadow-amber-500/20',
  secondary:
    'light:bg-stone-100 light:text-stone-700 light:hover:bg-stone-200 ' +
    'light:border light:border-stone-200',
  danger:
    'light:bg-red-600 light:hover:bg-red-500 light:text-white',
  ghost:
    'light:text-stone-500 light:hover:text-stone-700 light:hover:bg-stone-100',
  outline:
    'light:border-stone-200 light:text-stone-600 light:hover:text-stone-800 light:hover:bg-stone-50',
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
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900',
          'disabled:opacity-40 disabled:pointer-events-none',
          'active:scale-[0.98]',
          variantStyles[variant],
          lightStyles[variant],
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
