import { useId, useMemo, type ReactNode } from 'react'
import { FieldContext } from '@/components/ui/field-context'
import { cn } from '@/lib/cn'

type FieldProps = {
  label?: ReactNode
  helper?: ReactNode
  error?: string
  counter?: { value: number; max: number }
  optional?: boolean
  className?: string
  children: ReactNode
}

export function Field({ label, helper, error, counter, optional, className, children }: FieldProps) {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [error ? errorId : null, helper ? hintId : null].filter(Boolean).join(' ') || undefined
  const control = useMemo(() => ({ id, describedBy, invalid: Boolean(error) }), [id, describedBy, error])
  const over = counter ? counter.value > counter.max : false

  return (
    <div className={cn('flex min-w-0 flex-col gap-2', className)}>
      {(label || counter) && (
        <div className="flex items-baseline justify-between gap-3">
          {label && (
            <label htmlFor={id} className="text-[13px] font-medium text-text-2">
              {label}
              {optional && <span className="ml-1.5 font-normal text-text-3">Optional</span>}
            </label>
          )}
          {counter && (
            <span
              className={cn('ml-auto text-[12px] tabular-nums', over ? 'text-danger' : 'text-text-3')}
              aria-live="polite"
            >
              {counter.value}/{counter.max}
            </span>
          )}
        </div>
      )}
      <FieldContext value={control}>{children}</FieldContext>
      {error && (
        <p id={errorId} className="text-[13px] text-danger">
          {error}
        </p>
      )}
      {helper && (
        <p id={hintId} className="text-[13px] leading-5 text-text-3">
          {helper}
        </p>
      )}
    </div>
  )
}
