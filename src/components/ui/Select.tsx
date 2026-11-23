import { ChevronDown } from 'lucide-react'
import type { ComponentProps } from 'react'
import { useFieldControl } from '@/components/ui/field-context'
import { inputBase } from '@/components/ui/input-styles'
import { cn } from '@/lib/cn'

type SelectProps = ComponentProps<'select'> & {
  options: readonly (string | { value: string; label: string })[]
  placeholder?: string
}

export function Select({ options, placeholder, className, ...rest }: SelectProps) {
  const control = useFieldControl(rest)
  return (
    <div className="relative">
      <select
        {...rest}
        {...control}
        className={cn(inputBase, 'h-11 appearance-none pr-10 pl-3.5 [&>option]:bg-surface', className)}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((option) => {
          const value = typeof option === 'string' ? option : option.value
          const label = typeof option === 'string' ? option : option.label
          return (
            <option key={value} value={value}>
              {label}
            </option>
          )
        })}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-text-3"
      />
    </div>
  )
}
