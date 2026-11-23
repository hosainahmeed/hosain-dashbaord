import type { ComponentProps, ReactNode } from 'react'
import { buttonStyles, type ButtonVariant } from '@/components/ui/button-styles'
import { Spinner } from '@/components/ui/Spinner'
import { cn } from '@/lib/cn'

type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant
  loading?: boolean
  icon?: ReactNode
  fullWidth?: boolean
}

export function Button({
  variant = 'secondary',
  loading = false,
  icon,
  fullWidth,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonStyles(variant, fullWidth), className)}
      {...rest}
    >
      {loading ? <Spinner /> : icon}
      {children}
    </button>
  )
}
