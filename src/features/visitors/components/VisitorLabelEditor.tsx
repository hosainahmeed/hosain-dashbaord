import { Check, Pencil, X } from 'lucide-react'
import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { IconButton, Input, useToast } from '@/components/ui'
import { useUpdateVisitorMutation } from '@/features/visitors/api'
import { getErrorMessage } from '@/lib/errors'

type VisitorLabelEditorProps = { id: string; label: string; displayName: string }

export function VisitorLabelEditor({ id, label, displayName }: VisitorLabelEditorProps) {
  const toast = useToast()
  const [updateVisitor, { isLoading }] = useUpdateVisitorMutation()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(label)

  const start = () => {
    setDraft(label)
    setEditing(true)
  }

  const save = async (event?: FormEvent) => {
    event?.preventDefault()
    const next = draft.trim()
    if (next === label) {
      setEditing(false)
      return
    }
    try {
      await updateVisitor({ id, body: { label: next } }).unwrap()
      setEditing(false)
      toast.success(next ? 'Label saved' : 'Label removed')
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t save the label.'))
    }
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      setEditing(false)
    }
  }

  if (editing) {
    return (
      <form onSubmit={save} className="flex items-center gap-1">
        <div className="min-w-0 flex-1">
          <Input
            autoFocus
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={onKeyDown}
            maxLength={120}
            placeholder="Name this visitor"
            aria-label="Visitor label"
          />
        </div>
        <IconButton type="submit" variant="primary" label="Save label" icon={<Check className="size-4" />} loading={isLoading} />
        <IconButton label="Cancel" icon={<X className="size-4" />} onClick={() => setEditing(false)} disabled={isLoading} />
      </form>
    )
  }

  return (
    <div className="flex min-w-0 items-center gap-1">
      <h2 className="min-w-0 truncate text-[20px] leading-tight font-semibold tracking-[-0.01em] text-text">
        {displayName}
      </h2>
      <IconButton small label={label ? 'Edit label' : 'Add a label'} icon={<Pencil className="size-4" />} onClick={start} />
    </div>
  )
}
