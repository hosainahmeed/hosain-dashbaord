import { ArrowDown } from 'lucide-react'
import { Fragment, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { Button, useToast } from '@/components/ui'
import { useLoadEarlierMessagesMutation } from '@/features/chat/api'
import { MessageBubble } from '@/features/chat/components/MessageBubble'
import { TypingIndicator } from '@/features/chat/components/TypingIndicator'
import { dayLabel, sameDay } from '@/features/chat/display'
import { useVisitorTyping } from '@/features/chat/socket/typing-store'
import type { ChatMessage } from '@/features/chat/types'
import { getErrorMessage } from '@/lib/errors'

const NEAR_BOTTOM_PX = 96

type MessageTimelineProps = {
  conversationId: string
  name: string
  messages: ChatMessage[]
  hasEarlier: boolean
  onRetry: (message: ChatMessage) => void
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function MessageTimeline({ conversationId, name, messages, hasEarlier, onRetry }: MessageTimelineProps) {
  const toast = useToast()
  const scrollRef = useRef<HTMLDivElement>(null)
  const anchor = useRef<{ height: number; top: number } | null>(null)
  const initialized = useRef(false)
  const typing = useVisitorTyping(conversationId)
  const [loadEarlier, { isLoading: loadingEarlier }] = useLoadEarlierMessagesMutation()
  const [atBottom, setAtBottom] = useState(true)
  const lastIncomingId = messages.findLast((message) => message.from === 'visitor')?._id
  const [seenIncomingId, setSeenIncomingId] = useState(lastIncomingId)
  const firstId = messages[0]?._id
  const lastId = messages.at(-1)?._id
  const lastFrom = messages.at(-1)?.from
  const lastAdmin = messages.findLast((message) => message.from === 'admin' && !message.sendState)
  const showNewPill = !atBottom && lastIncomingId !== undefined && lastIncomingId !== seenIncomingId

  const scrollToBottom = (smooth: boolean) => {
    const element = scrollRef.current
    if (!element) return
    element.scrollTo({ top: element.scrollHeight, behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'auto' })
  }

  const onScroll = () => {
    const element = scrollRef.current
    if (!element) return
    const near = element.scrollHeight - element.scrollTop - element.clientHeight < NEAR_BOTTOM_PX
    if (near !== atBottom) setAtBottom(near)
    if (near && seenIncomingId !== lastIncomingId) setSeenIncomingId(lastIncomingId)
  }

  const followNewContent = useEffectEvent(() => {
    if (!initialized.current) {
      initialized.current = true
      scrollToBottom(false)
      return
    }
    if (atBottom || lastFrom === 'admin') scrollToBottom(true)
  })

  useLayoutEffect(() => {
    const element = scrollRef.current
    const saved = anchor.current
    if (!element || !saved) return
    element.scrollTop = element.scrollHeight - saved.height + saved.top
    anchor.current = null
  }, [firstId])

  useLayoutEffect(() => {
    followNewContent()
  }, [lastId, typing])

  const onLoadEarlier = async () => {
    const element = scrollRef.current
    const before = messages.find((message) => !message.sendState)?._id
    if (!element || !before) return
    anchor.current = { height: element.scrollHeight, top: element.scrollTop }
    try {
      await loadEarlier({ id: conversationId, before }).unwrap()
    } catch (cause) {
      anchor.current = null
      toast.error(getErrorMessage(cause, 'Couldn’t load earlier messages.'))
    }
  }

  return (
    <div className="relative min-h-0 flex-1">
      <div
        ref={scrollRef}
        onScroll={onScroll}
        className="scrollbar-thin h-full overflow-y-auto overscroll-contain px-3 py-4 sm:px-5"
        role="log"
        aria-label={`Conversation with ${name}`}
        aria-live="polite"
      >
        {hasEarlier && (
          <div className="mb-4 flex justify-center">
            <Button variant="ghost" loading={loadingEarlier} onClick={onLoadEarlier}>
              Load earlier messages
            </Button>
          </div>
        )}
        <ol className="flex flex-col gap-2">
          {messages.map((message, index) => {
            const previous = messages[index - 1]
            const newDay = !previous || !sameDay(previous.createdAt, message.createdAt)
            return (
              <Fragment key={message.clientId ?? message._id}>
                {newDay && (
                  <li className="flex justify-center py-2" role="separator" aria-label={dayLabel(message.createdAt)}>
                    <span className="rounded-full bg-fill px-3 py-1 text-[12px] font-medium text-text-3">
                      {dayLabel(message.createdAt)}
                    </span>
                  </li>
                )}
                <MessageBubble
                  message={message}
                  seen={message === lastAdmin && Boolean(message.readAt)}
                  onRetry={onRetry}
                />
              </Fragment>
            )
          })}
        </ol>
        {typing && (
          <div className="mt-2 flex">
            <TypingIndicator name={name} />
          </div>
        )}
      </div>
      {showNewPill && (
        <button
          type="button"
          onClick={() => scrollToBottom(true)}
          className="toast-enter absolute bottom-3 left-1/2 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-surface-hover px-4 text-[13px] font-semibold text-text shadow-[var(--shadow-overlay)] hover:text-accent"
        >
          New messages
          <ArrowDown className="size-4" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
