import { ArrowLeft } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ConfirmDialog, ErrorState, Skeleton, StatusChip, iconButtonStyles, useToast } from '@/components/ui'
import { useDeleteMessageMutation, useGetMessageQuery, useUpdateMessageStatusMutation } from '@/features/messages/api'
import { MessageActions } from '@/features/messages/components/MessageActions'
import type { MessageStatus } from '@/features/messages/types'
import { useMessageFilters } from '@/features/messages/use-message-filters'
import { getErrorMessage } from '@/lib/errors'
import { formatDateTime } from '@/lib/format'

const STATUS_LABEL: Record<MessageStatus, string> = { unread: 'Unread', read: 'Read', archived: 'Archived' }

export function MessageDetailPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const { search } = useMessageFilters()
  const { data: message, error, isLoading, isFetching, refetch } = useGetMessageQuery(id)
  const [updateStatus, { isLoading: updating }] = useUpdateMessageStatusMutation()
  const [deleteMessage, { isLoading: deleting }] = useDeleteMessageMutation()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const autoRead = useRef(new Set<string>())
  const backTo = `/messages${search}`

  useEffect(() => {
    if (!message || message.status !== 'unread' || autoRead.current.has(message._id)) return
    autoRead.current.add(message._id)
    updateStatus({ id: message._id, status: 'read' })
  }, [message, updateStatus])

  const changeStatus = async (status: MessageStatus) => {
    try {
      await updateStatus({ id, status }).unwrap()
      if (status === 'archived') toast.success('Message archived')
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t update the message.'))
    }
  }

  const confirmDelete = async () => {
    try {
      await deleteMessage(id).unwrap()
      setConfirmOpen(false)
      toast.success('Message deleted')
      navigate(backTo, { replace: true })
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t delete the message.'))
    }
  }

  return (
    <article className="rounded-[20px] bg-surface p-5 sm:p-7" aria-busy={isLoading}>
      <Link to={backTo} className={`${iconButtonStyles('ghost')} -mt-2 -ml-2 mb-2 lg:hidden`} aria-label="Back to messages">
        <ArrowLeft className="size-5" />
      </Link>
      {isLoading ? (
        <div className="flex flex-col gap-3" role="status" aria-label="Loading message">
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="mt-4 h-28 w-full" />
        </div>
      ) : error || !message ? (
        <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
      ) : (
        <>
          <header className="flex flex-col gap-4 border-b border-divider pb-5">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-[20px] leading-tight font-semibold tracking-[-0.01em] text-text sm:text-[22px]">
                {message.subject?.trim() || 'No subject'}
              </h2>
              <StatusChip tone={message.status === 'unread' ? 'accent' : 'neutral'}>{STATUS_LABEL[message.status]}</StatusChip>
            </div>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-[14px]">
              <dt className="text-text-3">From</dt>
              <dd className="truncate font-medium text-text">{message.name}</dd>
              <dt className="text-text-3">Email</dt>
              <dd className="truncate">
                <a href={`mailto:${message.email}`} className="text-accent hover:text-accent-hover">
                  {message.email}
                </a>
              </dd>
              {message.company && (
                <>
                  <dt className="text-text-3">Company</dt>
                  <dd className="truncate text-text-2">{message.company}</dd>
                </>
              )}
              <dt className="text-text-3">Received</dt>
              <dd className="text-text-2">
                <time dateTime={message.createdAt}>{formatDateTime(message.createdAt)}</time>
              </dd>
            </dl>
            <MessageActions
              message={message}
              busy={updating}
              onStatus={changeStatus}
              onDelete={() => setConfirmOpen(true)}
            />
          </header>
          <p className="pt-5 text-[15px] leading-7 whitespace-pre-wrap text-text-2 [overflow-wrap:anywhere]">
            {message.message}
          </p>
        </>
      )}
      <ConfirmDialog
        open={confirmOpen}
        title="Delete this message?"
        description="It will be permanently removed. This can’t be undone."
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </article>
  )
}
