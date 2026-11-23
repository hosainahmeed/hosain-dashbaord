import type { ComponentProps } from 'react'
import { useFieldControl } from '@/components/ui/field-context'
import { inputBase } from '@/components/ui/input-styles'
import { cn } from '@/lib/cn'

export function Textarea({ className, rows = 4, ...rest }: ComponentProps<'textarea'>) {
  const control = useFieldControl(rest)
  return (
    <textarea
      rows={rows}
      {...rest}
      {...control}
      className={cn(inputBase, 'resize-y px-3.5 py-3 leading-6 [field-sizing:content] min-h-24', className)}
    />
  )
}
