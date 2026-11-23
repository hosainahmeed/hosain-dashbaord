import { X } from 'lucide-react'
import { useState, type ClipboardEvent, type KeyboardEvent } from 'react'
import { useFieldControl } from '@/components/ui/field-context'
import { cn } from '@/lib/cn'

type ChipsInputProps = {
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
  maxItems?: number
  id?: string
  onBlur?: () => void
}

export function ChipsInput({ value, onChange, placeholder = 'Type and press Enter', maxItems, id, onBlur }: ChipsInputProps) {
  const [draft, setDraft] = useState('')
  const control = useFieldControl({ id })
  const full = maxItems !== undefined && value.length >= maxItems

  const add = (raw: string[]) => {
    const next = [...value]
    for (const item of raw.map((entry) => entry.trim()).filter(Boolean)) {
      if (maxItems !== undefined && next.length >= maxItems) break
      if (!next.some((existing) => existing.toLowerCase() === item.toLowerCase())) next.push(item)
    }
    if (next.length !== value.length) onChange(next)
  }

  const remove = (index: number) => onChange(value.filter((_, i) => i !== index))

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if ((event.key === 'Enter' || event.key === ',') && !event.nativeEvent.isComposing) {
      event.preventDefault()
      if (draft.trim()) {
        add([draft])
        setDraft('')
      }
    } else if (event.key === 'Backspace' && draft === '' && value.length > 0) {
      event.preventDefault()
      remove(value.length - 1)
    }
  }

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const text = event.clipboardData.getData('text')
    if (!text.includes(',') && !text.includes('\n')) return
    event.preventDefault()
    add(text.split(/[,\n]/))
  }

  const commitDraft = () => {
    if (draft.trim()) {
      add([draft])
      setDraft('')
    }
    onBlur?.()
  }

  return (
    <div
      className={cn(
        'flex min-h-11 flex-wrap items-center gap-1.5 rounded-[12px] bg-fill px-2 py-1.5 outline-2 outline-transparent -outline-offset-2 transition-[outline-color] duration-150',
        'focus-within:outline-accent has-[input[aria-invalid=true]]:outline-danger/70',
      )}
    >
      {value.map((chip, index) => (
        <span
          key={`${chip}-${index}`}
          className="inline-flex h-8 items-center gap-1 rounded-full bg-fill-hover pr-1 pl-3 text-[13px] font-medium text-text"
        >
          {chip}
          <button
            type="button"
            onClick={() => remove(index)}
            aria-label={`Remove ${chip}`}
            className="flex size-6 items-center justify-center rounded-full text-text-3 hover:bg-fill hover:text-text"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </span>
      ))}
      <input
        {...control}
        value={draft}
        onChange={(event) => setDraft(event.target.value.replace(',', ''))}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        onBlur={commitDraft}
        disabled={full}
        placeholder={full ? 'Limit reached' : value.length ? 'Add more…' : placeholder}
        className="h-8 min-w-28 flex-1 bg-transparent px-1.5 text-[15px] text-text outline-none placeholder:text-text-3"
      />
    </div>
  )
}
