import { Ban } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { conversationName, preview } from '@/features/chat/display'
import type { Conversation } from '@/features/chat/types'
import { OnlineDot } from '@/features/visitors/components/VisitorBadges'
import { cn } from '@/lib/cn'
import { formatRelative } from '@/lib/format'

type ConversationRowProps = { conversation: Conversation; search: string }

export function ConversationRow({ conversation, search }: ConversationRowProps) {
  const unread = conversation.unreadForAdmin
  const last = conversation.lastMessage
  const at = last?.at ?? conversation.createdAt

  return (
    <NavLink
      to={`/chat/${conversation._id}${search}`}
      className={({ isActive }) =>
        cn(
          'flex items-start gap-3 rounded-[14px] px-3 py-3 transition-colors duration-150',
          isActive ? 'bg-fill-hover' : 'hover:bg-fill',
        )
      }
    >
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <OnlineDot online={conversation.visitorOnline} />
          <span className={cn('truncate text-[14px]', unread ? 'font-semibold text-text' : 'font-medium text-text-2')}>
            {conversationName(conversation)}
          </span>
          {conversation.blocked && (
            <Ban className="size-3.5 shrink-0 text-danger" aria-label="Blocked" role="img" />
          )}
          <time dateTime={at} className="ml-auto shrink-0 text-[12px] text-text-3">
            {formatRelative(at)}
          </time>
        </span>
        <span className="mt-0.5 flex items-center gap-2">
          <span className={cn('min-w-0 flex-1 truncate text-[13px]', unread ? 'text-text-2' : 'text-text-3')}>
            {last ? `${last.from === 'admin' ? 'You: ' : ''}${preview(last.body, 120)}` : 'No messages yet'}
          </span>
          {unread > 0 && (
            <span className="min-w-5 shrink-0 rounded-full bg-accent px-1.5 text-center text-[11px] leading-5 font-semibold tabular-nums text-on-accent">
              {unread > 99 ? '99+' : unread}
              <span className="sr-only"> unread</span>
            </span>
          )}
        </span>
      </span>
    </NavLink>
  )
}
