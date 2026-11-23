import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ToggleChipProps = {
  pressed: boolean
  onPressedChange: (pressed: boolean) => void
  icon?: ReactNode
  children: ReactNode
}

export function ToggleChip({ pressed, onPressedChange, icon, children }: ToggleChipProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => onPressedChange(!pressed)}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[13px] font-semibold whitespace-nowrap',
        'transition-[background-color,color,transform] duration-150 active:scale-[0.98] [&_svg]:size-4',
        pressed ? 'bg-accent/15 text-accent hover:bg-accent/20' : 'bg-fill text-text-2 hover:bg-fill-hover hover:text-text',
      )}
    >
      {icon}
      {children}
    </button>
  )
}
