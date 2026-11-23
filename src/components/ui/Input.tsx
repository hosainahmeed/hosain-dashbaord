import type { ComponentProps, ReactNode } from 'react'
import { useFieldControl } from '@/components/ui/field-context'
import { inputBase } from '@/components/ui/input-styles'
import { cn } from '@/lib/cn'

type InputProps = ComponentProps<'input'> & {
  leading?: ReactNode
  trailing?: ReactNode
}

export function Input({ leading, trailing, className, ...rest }: InputProps) {
  const control = useFieldControl(rest)
  return (
    <div className="relative flex items-center">
      {leading && (
        <span className="pointer-events-none absolute left-3.5 flex text-text-3">{leading}</span>
      )}
      <input
        {...rest}
        {...control}
        className={cn(inputBase, 'h-11 px-3.5', leading && 'pl-10', trailing && 'pr-12', className)}
      />
      {trailing && <span className="absolute right-1 flex">{trailing}</span>}
    </div>
  )
}
