import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={id} className="block text-sm font-medium text-ink-300 mb-1.5">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            'field',
            error && '!border-terra-500 focus:!border-terra-500 focus:!shadow-[0_0_0_3px_rgba(204,96,71,0.12)]',
            className
          )}
          {...props}
        />
        {error && <p className="mt-1.5 text-xs text-terra-400">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
