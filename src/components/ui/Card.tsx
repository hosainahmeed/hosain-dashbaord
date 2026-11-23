import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type CardProps = {
  title?: ReactNode
  description?: ReactNode
  actions?: ReactNode
  id?: string
  className?: string
  bodyClassName?: string
  children: ReactNode
}

export function Card({ title, description, actions, id, className, bodyClassName, children }: CardProps) {
  const headingId = id ? `${id}-title` : undefined
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn('scroll-mt-24 rounded-[20px] bg-surface p-5 sm:p-6', className)}
    >
      {(title || actions) && (
        <header className="mb-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            {title && (
              <h2 id={headingId} className="text-[17px] font-semibold tracking-[-0.01em] text-text">
                {title}
              </h2>
            )}
            {description && <p className="mt-1 text-[14px] leading-5 text-text-3">{description}</p>}
          </div>
          {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        </header>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  )
}
