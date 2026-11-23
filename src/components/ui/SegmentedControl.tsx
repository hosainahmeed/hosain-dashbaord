import { rovingKeyHandler } from '@/components/ui/roving-keys'
import { cn } from '@/lib/cn'

type Option<T extends string> = { value: T; label: string }

type SegmentedControlProps<T extends string> = {
  options: readonly Option<T>[]
  value: T
  onChange: (value: T) => void
  ariaLabel: string
  className?: string
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: SegmentedControlProps<T>) {
  const values = options.map((option) => option.value)
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      onKeyDown={rovingKeyHandler(values, value, onChange)}
      className={cn('inline-flex rounded-full bg-fill p-1', className)}
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            data-roving
            onClick={() => onChange(option.value)}
            className={cn(
              'min-h-9 flex-1 rounded-full px-4 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150',
              active ? 'bg-surface-hover text-text' : 'text-text-3 hover:text-text',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
