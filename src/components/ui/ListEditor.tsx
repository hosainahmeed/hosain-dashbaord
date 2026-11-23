import { Plus, X } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { IconButton } from '@/components/ui/IconButton'
import { inputBase } from '@/components/ui/input-styles'
import { ReorderButtons } from '@/components/ui/ReorderButtons'
import { moveItem } from '@/lib/array'
import { cn } from '@/lib/cn'

type ListEditorProps = {
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
  addLabel?: string
  itemName?: string
  multiline?: boolean
}

export function ListEditor({
  value,
  onChange,
  placeholder,
  addLabel = 'Add item',
  itemName = 'item',
  multiline,
}: ListEditorProps) {
  const listRef = useRef<HTMLOListElement>(null)

  const update = (index: number, text: string) => onChange(value.map((item, i) => (i === index ? text : item)))
  const remove = (index: number) => onChange(value.filter((_, i) => i !== index))
  const add = () => {
    onChange([...value, ''])
    requestAnimationFrame(() => {
      const fields = listRef.current?.querySelectorAll<HTMLElement>('input, textarea')
      fields?.[fields.length - 1]?.focus()
    })
  }

  return (
    <div className="flex flex-col gap-2">
      {value.length > 0 && (
        <ol ref={listRef} className="flex flex-col gap-2">
          {value.map((item, index) => {
            const label = `${itemName} ${index + 1}`
            return (
              <li key={index} className="flex items-start gap-1">
                {multiline ? (
                  <textarea
                    aria-label={label}
                    value={item}
                    rows={2}
                    placeholder={placeholder}
                    onChange={(event) => update(index, event.target.value)}
                    className={cn(inputBase, 'min-h-11 resize-y px-3.5 py-2.5 leading-6 [field-sizing:content]')}
                  />
                ) : (
                  <input
                    aria-label={label}
                    value={item}
                    placeholder={placeholder}
                    onChange={(event) => update(index, event.target.value)}
                    className={cn(inputBase, 'h-11 px-3.5')}
                  />
                )}
                <span className="flex items-center pt-1">
                  <ReorderButtons
                    index={index}
                    count={value.length}
                    itemLabel={label}
                    onMove={(from, to) => onChange(moveItem(value, from, to))}
                  />
                  <IconButton small label={`Remove ${label}`} icon={<X className="size-4" />} onClick={() => remove(index)} />
                </span>
              </li>
            )
          })}
        </ol>
      )}
      <Button variant="ghost" icon={<Plus className="size-4" />} onClick={add} className="self-start px-3">
        {addLabel}
      </Button>
    </div>
  )
}
