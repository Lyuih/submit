import type { StepResult } from '@/types/application'
import type { ProcessStep } from '@/types/template'
import { cn } from '@/lib/cn'
import { Check, X, Minus, Circle } from 'lucide-react'
import { STEP_TYPE_LABELS } from '@/constants/status'

interface StepProgressBarProps {
  steps: ProcessStep[]
  results: StepResult[]
  currentIndex: number
  terminated?: boolean
  terminationIndex?: number
}

export function StepProgressBar({ steps, results, currentIndex, terminated, terminationIndex }: StepProgressBarProps) {
  return (
    <div className="flex items-start gap-1 overflow-x-auto pb-2">
      {steps.map((step, i) => {
        const result = results.find((r) => r.step_order === step.order)
        const isCurrent = i === currentIndex && !terminated
        const isPassed = result?.status === 'passed' || result?.status === 'skipped'
        const isFailed = result?.status === 'failed' || (!!terminated && terminationIndex === step.order)

        let icon: React.ReactNode
        let dotStyle: string
        if (isFailed) {
          icon = <X size={12} />
          dotStyle = 'bg-terra-500/20 text-terra-400 border-terra-500/30'
        } else if (isPassed) {
          icon = <Check size={12} />
          dotStyle = 'bg-sage-500/20 text-sage-400 border-sage-500/30'
        } else if (isCurrent) {
          icon = <Circle size={10} className="animate-pulse fill-current" />
          dotStyle = 'bg-accent-500/20 text-accent-400 border-accent-500/30 shadow-[0_0_12px_rgba(212,120,44,0.15)]'
        } else {
          icon = <Minus size={10} />
          dotStyle = 'bg-ink-700/50 text-ink-600 border-white/[0.03]'
        }

        return (
          <div key={step.order} className="flex items-center flex-1 min-w-0">
            <div className="flex flex-col items-center">
              <div className={cn(
                'w-7 h-7 rounded-full flex items-center justify-center text-[10px] shrink-0 border',
                dotStyle
              )}>
                {icon}
              </div>
              <span className="mt-1.5 text-[10px] text-ink-400 text-center whitespace-nowrap font-medium">
                {step.name}
              </span>
              <span className="text-[9px] text-ink-600">
                {STEP_TYPE_LABELS[step.type]}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={cn(
                'h-px flex-1 mx-1 mt-3.5',
                isPassed ? 'bg-sage-400/30' : 'bg-white/[0.03]'
              )} />
            )}
          </div>
        )
      })}
    </div>
  )
}
