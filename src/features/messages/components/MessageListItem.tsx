import { NavLink } from 'react-router-dom'
import type { Message } from '@/features/messages/types'
import { cn } from '@/lib/cn'
import { formatRelative } from '@/lib/format'

type MessageListItemProps = { message: Message; search: string }

export function MessageListItem({ message, search }: MessageListItemProps) {
  const unread = message.status === 'unread'
  const preview = message.subject?.trim() || message.message.split('\n')[0]
  return (
    <NavLink
      to={`/messages/${message._id}${search}`}
      className={({ isActive }) =>
        cn(
          'flex items-start gap-3 rounded-[14px] px-3 py-3 transition-colors duration-150',
          isActive ? 'bg-fill-hover' : 'hover:bg-fill',
        )
      }
    >
      <span
        aria-hidden="true"
        className={cn('mt-[7px] size-2 shrink-0 rounded-full', unread ? 'bg-accent' : 'bg-transparent')}
      />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline gap-2">
          <span className={cn('truncate text-[14px]', unread ? 'font-semibold text-text' : 'font-medium text-text-2')}>
            {message.name}
          </span>
          {unread && <span className="sr-only">(unread)</span>}
          <time dateTime={message.createdAt} className="ml-auto shrink-0 text-[12px] text-text-3">
            {formatRelative(message.createdAt)}
          </time>
        </span>
        <span className={cn('mt-0.5 block truncate text-[13px]', unread ? 'text-text-2' : 'text-text-3')}>
          {preview}
        </span>
      </span>
    </NavLink>
  )
}
