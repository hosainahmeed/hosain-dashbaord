import { Archive, ArchiveRestore, Mail, MailOpen, Reply, Trash2 } from 'lucide-react'
import { IconButton, buttonStyles } from '@/components/ui'
import type { Message, MessageStatus } from '@/features/messages/types'

type MessageActionsProps = {
  message: Message
  busy: boolean
  onStatus: (status: MessageStatus) => void
  onDelete: () => void
}

export function MessageActions({ message, busy, onStatus, onDelete }: MessageActionsProps) {
  const subject = `Re: ${message.subject?.trim() || 'Your message'}`
  const mailto = `mailto:${message.email}?subject=${encodeURIComponent(subject)}`
  const archived = message.status === 'archived'

  return (
    <div className="flex flex-wrap items-center gap-1">
      <a href={mailto} className={buttonStyles('primary')}>
        <Reply className="size-4" aria-hidden="true" />
        Reply
      </a>
      {message.status === 'unread' ? (
        <IconButton label="Mark as read" icon={<MailOpen className="size-[18px]" />} disabled={busy} onClick={() => onStatus('read')} />
      ) : (
        <IconButton label="Mark as unread" icon={<Mail className="size-[18px]" />} disabled={busy} onClick={() => onStatus('unread')} />
      )}
      {archived ? (
        <IconButton
          label="Move back to inbox"
          icon={<ArchiveRestore className="size-[18px]" />}
          disabled={busy}
          onClick={() => onStatus('read')}
        />
      ) : (
        <IconButton label="Archive" icon={<Archive className="size-[18px]" />} disabled={busy} onClick={() => onStatus('archived')} />
      )}
      <IconButton variant="danger" label="Delete message" icon={<Trash2 className="size-[18px]" />} onClick={onDelete} />
    </div>
  )
}
