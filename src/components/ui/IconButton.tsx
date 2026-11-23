import type { ComponentProps, ReactNode } from 'react'
import { iconButtonStyles, type ButtonVariant } from '@/components/ui/button-styles'
import { Spinner } from '@/components/ui/Spinner'
import { cn } from '@/lib/cn'

type IconButtonProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> & {
  label: string
  icon: ReactNode
  variant?: ButtonVariant
  small?: boolean
  loading?: boolean
}

export function IconButton({
  label,
  icon,
  variant = 'ghost',
  small,
  loading,
  disabled,
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      disabled={disabled || loading}
      className={cn(iconButtonStyles(variant, small), className)}
      {...rest}
    >
      {loading ? <Spinner /> : icon}
    </button>
  )
}
