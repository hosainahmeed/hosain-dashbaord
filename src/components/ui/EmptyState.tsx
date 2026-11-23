import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type EmptyStateProps = {
  icon?: ReactNode
  title: string
  description?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center px-6 py-14 text-center', className)}>
      {icon && <div className="mb-4 text-text-3 [&_svg]:size-7">{icon}</div>}
      <h3 className="text-[17px] font-semibold text-text">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-[14px] leading-6 text-text-3">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
