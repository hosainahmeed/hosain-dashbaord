import { useId, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SwitchProps = {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label?: ReactNode
  description?: ReactNode
  ariaLabel?: string
  disabled?: boolean
  className?: string
}

export function Switch({
  checked,
  onCheckedChange,
  label,
  description,
  ariaLabel,
  disabled,
  className,
}: SwitchProps) {
  const id = useId()
  const control = (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label ? undefined : ariaLabel}
      aria-describedby={description ? `${id}-desc` : undefined}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'group relative inline-flex h-11 w-[52px] shrink-0 items-center justify-center rounded-full disabled:opacity-45',
      )}
    >
      <span
        className={cn(
          'flex h-7 w-12 items-center rounded-full p-0.5 transition-colors duration-200',
          checked ? 'bg-accent' : 'bg-fill-hover',
        )}
      >
        <span
          className={cn(
            'size-6 rounded-full transition-transform duration-200 ease-[var(--ease-soft)]',
            checked ? 'translate-x-5 bg-on-accent' : 'translate-x-0 bg-text',
          )}
        />
      </span>
    </button>
  )

  if (!label) return <span className={className}>{control}</span>

  return (
    <div className={cn('flex items-center justify-between gap-4', className)}>
      <div className="min-w-0">
        <label htmlFor={id} className="text-[15px] font-medium text-text">
          {label}
        </label>
        {description && (
          <p id={`${id}-desc`} className="mt-0.5 text-[13px] leading-5 text-text-3">
            {description}
          </p>
        )}
      </div>
      {control}
    </div>
  )
}
