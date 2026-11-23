import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type ChipTone = 'success' | 'neutral' | 'accent' | 'warning' | 'danger'

const TONES: Record<ChipTone, string> = {
  success: 'bg-success/12 text-success',
  neutral: 'bg-fill text-text-2',
  accent: 'bg-accent/15 text-accent',
  warning: 'bg-warning/12 text-warning',
  danger: 'bg-danger/12 text-danger',
}

type StatusChipProps = { tone?: ChipTone; className?: string; children: ReactNode }

export function StatusChip({ tone = 'neutral', className, children }: StatusChipProps) {
  return (
    <span
      className={cn(
        'inline-flex h-6 shrink-0 items-center rounded-full px-2.5 text-[12px] font-semibold whitespace-nowrap',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
