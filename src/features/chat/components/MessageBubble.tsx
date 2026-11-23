import { LinkifiedText } from '@/features/chat/components/LinkifiedText'
import type { ChatMessage } from '@/features/chat/types'
import { cn } from '@/lib/cn'
import { formatDateTime, formatTime } from '@/lib/format'

type MessageBubbleProps = { message: ChatMessage; seen: boolean; onRetry: (message: ChatMessage) => void }

export function MessageBubble({ message, seen, onRetry }: MessageBubbleProps) {
  const mine = message.from === 'admin'
  const pending = message.sendState === 'pending'
  const failed = message.sendState === 'failed'

  return (
    <li className={cn('flex flex-col', mine ? 'items-end' : 'items-start')}>
      <span className="sr-only">{mine ? 'You' : 'Visitor'}: </span>
      <div
        className={cn(
          'max-w-[85%] rounded-[18px] px-3.5 py-2 text-[15px] leading-6 whitespace-pre-wrap [overflow-wrap:anywhere] sm:max-w-[70%]',
          mine ? 'rounded-br-[6px] bg-accent text-on-accent' : 'rounded-bl-[6px] bg-fill text-text',
          pending && 'opacity-70',
          failed && 'opacity-60',
        )}
      >
        <LinkifiedText
          text={message.body}
          linkClassName={cn('underline underline-offset-2', !mine && 'text-accent hover:text-accent-hover')}
        />
      </div>
      <span className="mt-1 flex items-center gap-1.5 px-1 text-[11px] text-text-3">
        {failed ? (
          <>
            <span className="text-danger">Not sent</span>
            <button
              type="button"
              onClick={() => onRetry(message)}
              className="-my-3 inline-flex min-h-11 items-center rounded-full px-2.5 font-semibold text-accent hover:bg-fill hover:text-accent-hover"
            >
              Retry
            </button>
          </>
        ) : pending ? (
          <span>Sending…</span>
        ) : (
          <time dateTime={message.createdAt} title={formatDateTime(message.createdAt)}>
            {formatTime(message.createdAt)}
          </time>
        )}
        {seen && <span className="font-medium text-text-2">· Seen</span>}
      </span>
    </li>
  )
}
