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
        let bgColor: string
        if (isFailed) {
          icon = <X size={12} />
          bgColor = 'bg-red-500 text-white'
        } else if (isPassed) {
          icon = <Check size={12} />
          bgColor = 'bg-green-500 text-white'
        } else if (isCurrent) {
          icon = <Circle size={12} className="animate-pulse" />
          bgColor = 'bg-primary-500 text-white'
        } else {
          icon = <Minus size={12} />
          bgColor = 'bg-gray-200 text-gray-400 dark:bg-gray-700 dark:text-gray-500'
        }

        return (
          <div key={step.order} className="flex items-center flex-1 min-w-0">
            <div className="flex flex-col items-center">
              <div className={cn('w-6 h-6 rounded-full flex items-center justify-center text-[10px] shrink-0', bgColor)}>
                {icon}
              </div>
              <span className="mt-1 text-[10px] text-gray-500 dark:text-gray-400 text-center whitespace-nowrap">
                {step.name}
              </span>
              <span className="text-[9px] text-gray-400 dark:text-gray-500">
                {STEP_TYPE_LABELS[step.type]}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={cn(
                'h-0.5 flex-1 mx-1 mt-3',
                isPassed ? 'bg-green-400' : 'bg-gray-200 dark:bg-gray-700'
              )} />
            )}
          </div>
        )
      })}
    </div>
  )
}
