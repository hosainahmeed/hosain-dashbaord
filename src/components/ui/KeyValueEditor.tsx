import { Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { IconButton } from '@/components/ui/IconButton'
import { inputBase } from '@/components/ui/input-styles'
import { ReorderButtons } from '@/components/ui/ReorderButtons'
import { moveItem } from '@/lib/array'
import { cn } from '@/lib/cn'

export type KeyValue = { label: string; value: string }

type KeyValueEditorProps = {
  value: KeyValue[]
  onChange: (value: KeyValue[]) => void
  labelPlaceholder?: string
  valuePlaceholder?: string
  addLabel?: string
  errors?: (Partial<Record<keyof KeyValue, string>> | undefined)[]
}

export function KeyValueEditor({
  value,
  onChange,
  labelPlaceholder = 'Label',
  valuePlaceholder = 'Value',
  addLabel = 'Add row',
  errors,
}: KeyValueEditorProps) {
  const update = (index: number, patch: Partial<KeyValue>) =>
    onChange(value.map((row, i) => (i === index ? { ...row, ...patch } : row)))

  return (
    <div className="flex flex-col gap-2">
      {value.length > 0 && (
        <ol className="flex flex-col gap-2">
          {value.map((row, index) => {
            const rowLabel = `row ${index + 1}`
            const rowErrors = errors?.[index]
            return (
              <li key={index} className="flex flex-col gap-1">
                <div className="flex items-center gap-1">
                  <div className="grid min-w-0 flex-1 grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr]">
                    <input
                      aria-label={`Value for ${rowLabel}`}
                      aria-invalid={rowErrors?.value ? true : undefined}
                      value={row.value}
                      placeholder={valuePlaceholder}
                      onChange={(event) => update(index, { value: event.target.value })}
                      className={cn(inputBase, 'h-11 px-3.5 font-semibold')}
                    />
                    <input
                      aria-label={`Label for ${rowLabel}`}
                      aria-invalid={rowErrors?.label ? true : undefined}
                      value={row.label}
                      placeholder={labelPlaceholder}
                      onChange={(event) => update(index, { label: event.target.value })}
                      className={cn(inputBase, 'h-11 px-3.5')}
                    />
                  </div>
                  <ReorderButtons
                    index={index}
                    count={value.length}
                    itemLabel={rowLabel}
                    onMove={(from, to) => onChange(moveItem(value, from, to))}
                  />
                  <IconButton
                    small
                    label={`Remove ${rowLabel}`}
                    icon={<X className="size-4" />}
                    onClick={() => onChange(value.filter((_, i) => i !== index))}
                  />
                </div>
                {(rowErrors?.value || rowErrors?.label) && (
                  <p className="text-[13px] text-danger">{rowErrors.value ?? rowErrors.label}</p>
                )}
              </li>
            )
          })}
        </ol>
      )}
      <Button
        variant="ghost"
        icon={<Plus className="size-4" />}
        onClick={() => onChange([...value, { label: '', value: '' }])}
        className="self-start px-3"
      >
        {addLabel}
      </Button>
    </div>
  )
}
