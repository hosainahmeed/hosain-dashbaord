import type { Blocker } from 'react-router-dom'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'

type UnsavedChangesDialogProps = { blocker: Blocker }

export function UnsavedChangesDialog({ blocker }: UnsavedChangesDialogProps) {
  return (
    <ConfirmDialog
      open={blocker.state === 'blocked'}
      title="Discard unsaved changes?"
      description="You have changes that haven’t been saved. If you leave now, they’ll be lost."
      confirmLabel="Discard and leave"
      cancelLabel="Keep editing"
      onConfirm={() => blocker.proceed?.()}
      onCancel={() => blocker.reset?.()}
    />
  )
}
