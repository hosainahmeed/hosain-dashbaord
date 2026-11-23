import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'bg-fill text-text hover:bg-fill-hover',
  ghost: 'bg-transparent text-text-2 hover:bg-fill hover:text-text',
  danger: 'bg-danger/12 text-danger hover:bg-danger/20',
}

export function buttonStyles(variant: ButtonVariant = 'secondary', fullWidth = false): string {
  return cn(
    'inline-flex min-h-11 select-none items-center justify-center gap-2 rounded-full px-5 text-[14px] font-semibold whitespace-nowrap',
    'transition-[background-color,color,transform,opacity] duration-150 ease-out active:scale-[0.98]',
    'disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45',
    VARIANTS[variant],
    fullWidth && 'w-full',
  )
}

const ICON_VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-hover',
  secondary: 'bg-fill text-text hover:bg-fill-hover',
  ghost: 'text-text-2 hover:bg-fill hover:text-text',
  danger: 'text-danger hover:bg-danger/12',
}

export function iconButtonStyles(variant: ButtonVariant = 'ghost', small = false): string {
  return cn(
    'inline-flex shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-150 active:scale-[0.96]',
    'disabled:pointer-events-none disabled:opacity-40',
    small ? 'size-9' : 'size-11',
    ICON_VARIANTS[variant],
  )
}
