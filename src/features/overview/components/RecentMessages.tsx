import { Link } from 'react-router-dom'
import type { Message } from '@/features/messages/types'
import { cn } from '@/lib/cn'
import { formatRelative } from '@/lib/format'

type RecentMessagesProps = { messages: Message[] }

export function RecentMessages({ messages }: RecentMessagesProps) {
  if (!messages.length) return <p className="py-6 text-center text-[14px] text-text-3">No messages yet.</p>
  return (
    <ul className="-mx-2 flex flex-col">
      {messages.map((message) => {
        const unread = message.status === 'unread'
        return (
          <li key={message._id} className="border-b border-divider last:border-0">
            <Link
              to={`/messages/${message._id}`}
              className="flex items-start gap-3 rounded-[12px] px-2 py-3 transition-colors duration-150 hover:bg-fill"
            >
              <span
                aria-hidden="true"
                className={cn('mt-2 size-2 shrink-0 rounded-full', unread ? 'bg-accent' : 'bg-transparent')}
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-2">
                  <span className={cn('truncate text-[14px]', unread ? 'font-semibold text-text' : 'font-medium text-text-2')}>
                    {message.name}
                  </span>
                  {unread && <span className="sr-only">(unread)</span>}
                  <span className="ml-auto shrink-0 text-[12px] text-text-3">{formatRelative(message.createdAt)}</span>
                </span>
                <span className="mt-0.5 block truncate text-[13px] text-text-3">
                  {message.subject || message.message}
                </span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
