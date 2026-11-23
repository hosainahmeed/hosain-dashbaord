import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, ConfirmDialog, useToast } from '@/components/ui'
import { useDeleteVisitorMutation } from '@/features/visitors/api'
import { getErrorMessage } from '@/lib/errors'

export function VisitorDangerZone({ id, name }: { id: string; name: string }) {
  const toast = useToast()
  const navigate = useNavigate()
  const [deleteVisitor, { isLoading }] = useDeleteVisitorMutation()
  const [confirming, setConfirming] = useState(false)

  const confirm = async () => {
    try {
      await deleteVisitor(id).unwrap()
      setConfirming(false)
      toast.success('Visitor data deleted')
      navigate('/visitors', { replace: true })
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t delete this visitor’s data.'))
    }
  }

  return (
    <Card
      title="Danger zone"
      description="Erase this visitor, their sessions and activity. Messages they sent are kept but unlinked."
    >
      <Button variant="danger" icon={<Trash2 className="size-4" />} onClick={() => setConfirming(true)}>
        Delete visitor data
      </Button>
      <ConfirmDialog
        open={confirming}
        title="Delete this visitor’s data?"
        description={`Everything recorded about “${name}” will be permanently erased. This can’t be undone.`}
        confirmLabel="Delete data"
        loading={isLoading}
        onConfirm={confirm}
        onCancel={() => setConfirming(false)}
      />
    </Card>
  )
}
