import { useState } from 'react'
import { Button, ChipsInput, Field, Textarea, useToast } from '@/components/ui'
import { useUpdateVisitorMutation } from '@/features/visitors/api'
import { getErrorMessage } from '@/lib/errors'

type VisitorNotesProps = { id: string; note: string; tags: string[] }

const NOTE_MAX = 2000

export function VisitorNotes({ id, note, tags }: VisitorNotesProps) {
  const toast = useToast()
  const [updateVisitor, { isLoading }] = useUpdateVisitorMutation()
  const [draftNote, setDraftNote] = useState(note)
  const [draftTags, setDraftTags] = useState(tags)
  const dirty = draftNote !== note || draftTags.join('\n') !== tags.join('\n')

  const save = async () => {
    try {
      await updateVisitor({ id, body: { note: draftNote.trim(), tags: draftTags } }).unwrap()
      setDraftNote(draftNote.trim())
      toast.success('Notes saved')
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t save your notes.'))
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Field label="Note" counter={{ value: draftNote.length, max: NOTE_MAX }}>
        <Textarea
          rows={3}
          value={draftNote}
          onChange={(event) => setDraftNote(event.target.value)}
          placeholder="Recruiter at Acme, asked about the mobile role"
        />
      </Field>
      <Field label="Tags" helper="Press Enter or comma to add.">
        <ChipsInput value={draftTags} onChange={setDraftTags} placeholder="recruiter" maxItems={20} />
      </Field>
      {dirty && (
        <div className="flex justify-end gap-2">
          <Button
            variant="ghost"
            disabled={isLoading}
            onClick={() => {
              setDraftNote(note)
              setDraftTags(tags)
            }}
          >
            Discard
          </Button>
          <Button variant="primary" loading={isLoading} disabled={draftNote.length > NOTE_MAX} onClick={save}>
            Save notes
          </Button>
        </div>
      )}
    </div>
  )
}
