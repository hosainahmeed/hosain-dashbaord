import { Ban, CircleCheck, RotateCcw, ShieldCheck, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ConfirmDialog, IconButton, useToast } from '@/components/ui'
import { useDeleteConversationMutation, useUpdateConversationMutation } from '@/features/chat/api'
import { conversationName } from '@/features/chat/display'
import type { Conversation, ConversationPatch } from '@/features/chat/types'
import { useChatFilters } from '@/features/chat/use-chat-filters'
import { getErrorMessage } from '@/lib/errors'

type Pending = 'block' | 'unblock' | 'delete' | null

export function ThreadActions({ conversation }: { conversation: Conversation }) {
  const toast = useToast()
  const navigate = useNavigate()
  const { search } = useChatFilters()
  const [confirm, setConfirm] = useState<Pending>(null)
  const [update, { isLoading: updating }] = useUpdateConversationMutation()
  const [remove, { isLoading: deleting }] = useDeleteConversationMutation()
  const id = conversation._id
  const name = conversationName(conversation)
  const closed = conversation.status === 'closed'

  const patch = async (body: ConversationPatch, done: string) => {
    try {
      await update({ id, body }).unwrap()
      setConfirm(null)
      toast.success(done)
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t update the conversation.'))
    }
  }

  const confirmDelete = async () => {
    try {
      await remove(id).unwrap()
      setConfirm(null)
      toast.success('Conversation deleted')
      navigate(`/chat${search}`, { replace: true })
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t delete the conversation.'))
    }
  }

  return (
    <div className="flex shrink-0 items-center">
      {closed ? (
        <IconButton
          label="Reopen conversation"
          icon={<RotateCcw className="size-[18px]" />}
          disabled={updating}
          onClick={() => patch({ status: 'open' }, 'Conversation reopened')}
        />
      ) : (
        <IconButton
          label="Close conversation"
          icon={<CircleCheck className="size-[18px]" />}
          disabled={updating}
          onClick={() => patch({ status: 'closed' }, 'Conversation closed')}
        />
      )}
      {conversation.blocked ? (
        <IconButton label="Unblock visitor" icon={<ShieldCheck className="size-[18px]" />} onClick={() => setConfirm('unblock')} />
      ) : (
        <IconButton label="Block visitor" icon={<Ban className="size-[18px]" />} onClick={() => setConfirm('block')} />
      )}
      <IconButton
        variant="danger"
        label="Delete conversation"
        icon={<Trash2 className="size-[18px]" />}
        onClick={() => setConfirm('delete')}
      />
      <ConfirmDialog
        open={confirm === 'block' || confirm === 'unblock'}
        title={confirm === 'unblock' ? `Unblock ${name}?` : `Block ${name}?`}
        description={
          confirm === 'unblock'
            ? 'They’ll be able to message you and start new chats again.'
            : 'They won’t be able to send messages or start new chats from this browser or network.'
        }
        confirmLabel={confirm === 'unblock' ? 'Unblock' : 'Block'}
        tone={confirm === 'unblock' ? 'primary' : 'danger'}
        loading={updating}
        onConfirm={() =>
          patch(
            { blocked: confirm !== 'unblock' },
            confirm === 'unblock' ? 'Visitor unblocked' : 'Visitor blocked',
          )
        }
        onCancel={() => setConfirm(null)}
      />
      <ConfirmDialog
        open={confirm === 'delete'}
        title="Delete this conversation?"
        description="The conversation and all its messages will be permanently removed. This can’t be undone."
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setConfirm(null)}
      />
    </div>
  )
}
