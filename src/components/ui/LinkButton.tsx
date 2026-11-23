import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { buttonStyles, type ButtonVariant } from '@/components/ui/button-styles'
import { cn } from '@/lib/cn'

type LinkButtonProps = {
  to: string
  variant?: ButtonVariant
  icon?: ReactNode
  external?: boolean
  className?: string
  children: ReactNode
}

export function LinkButton({ to, variant = 'secondary', icon, external, className, children }: LinkButtonProps) {
  const classes = cn(buttonStyles(variant), className)
  if (external) {
    return (
      <a href={to} target="_blank" rel="noreferrer" className={classes}>
        {icon}
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={classes}>
      {icon}
      {children}
    </Link>
  )
}
