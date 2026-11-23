import { ArrowLeft, ExternalLink, Mail, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { iconButtonStyles, StatusChip } from '@/components/ui'
import { ThreadActions } from '@/features/chat/components/ThreadActions'
import { conversationName, presenceLabel } from '@/features/chat/display'
import type { Conversation } from '@/features/chat/types'
import { useChatFilters } from '@/features/chat/use-chat-filters'
import { cn } from '@/lib/cn'
import { SITE_URL } from '@/lib/env'

const detailLink = 'inline-flex min-h-8 min-w-0 items-center gap-1.5 text-accent hover:text-accent-hover'

export function ThreadHeader({ conversation }: { conversation: Conversation }) {
  const { search } = useChatFilters()
  const name = conversationName(conversation)

  return (
    <header className="flex flex-col gap-2 border-b border-divider px-3 pt-3 pb-3 sm:px-5">
      <div className="flex items-center gap-2">
        <Link to={`/chat${search}`} className={cn(iconButtonStyles('ghost'), '-ml-1 lg:hidden')} aria-label="Back to chats">
          <ArrowLeft className="size-5" />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-2">
            <h2 className="truncate text-[17px] font-semibold tracking-[-0.01em] text-text">{name}</h2>
            {conversation.status === 'closed' && <StatusChip>Closed</StatusChip>}
            {conversation.blocked && <StatusChip tone="danger">Blocked</StatusChip>}
          </div>
          <p className="flex items-center gap-1.5 text-[13px] text-text-3">
            <span
              aria-hidden="true"
              className={cn('size-2 shrink-0 rounded-full', conversation.visitorOnline ? 'bg-success' : 'bg-fill-hover')}
            />
            {presenceLabel(conversation)}
          </p>
        </div>
        <ThreadActions conversation={conversation} />
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-text-3">
        {conversation.visitorEmail && (
          <a href={`mailto:${conversation.visitorEmail}`} className={detailLink}>
            <Mail className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{conversation.visitorEmail}</span>
          </a>
        )}
        {conversation.pagePath && (
          <a
            href={`${SITE_URL}${conversation.pagePath}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-8 min-w-0 items-center gap-1.5 hover:text-text"
          >
            <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Started on {conversation.pagePath}</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        )}
        {conversation.visitorObjectId && (
          <Link to={`/visitors/${conversation.visitorObjectId}`} className={detailLink}>
            <UserRound className="size-3.5 shrink-0" aria-hidden="true" />
            Visitor profile
          </Link>
        )}
      </div>
    </header>
  )
}
