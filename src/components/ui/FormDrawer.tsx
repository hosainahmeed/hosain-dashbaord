import { useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { Drawer } from '@/components/ui/Drawer'

type FormDrawerProps = {
  open: boolean
  onClose: () => void
  title: string
  description?: ReactNode
  formId: string
  saving: boolean
  dirty: boolean
  submitLabel?: string
  children: ReactNode
}

export function FormDrawer({
  open,
  onClose,
  title,
  description,
  formId,
  saving,
  dirty,
  submitLabel = 'Save',
  children,
}: FormDrawerProps) {
  const [confirming, setConfirming] = useState(false)

  const requestClose = () => {
    if (saving) return
    if (dirty) setConfirming(true)
    else onClose()
  }

  return (
    <>
      <Drawer
        open={open}
        onClose={requestClose}
        title={title}
        description={description}
        footer={
          <>
            <Button variant="ghost" onClick={requestClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" form={formId} variant="primary" loading={saving}>
              {submitLabel}
            </Button>
          </>
        }
      >
        {children}
      </Drawer>
      <ConfirmDialog
        open={confirming}
        title="Discard changes?"
        description="Your edits in this form haven’t been saved."
        confirmLabel="Discard"
        cancelLabel="Keep editing"
        onConfirm={() => {
          setConfirming(false)
          onClose()
        }}
        onCancel={() => setConfirming(false)}
      />
    </>
  )
}
