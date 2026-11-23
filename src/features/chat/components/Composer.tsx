import { SendHorizontal } from 'lucide-react'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { IconButton } from '@/components/ui'
import { inputBase } from '@/components/ui/input-styles'
import { QuickReplies } from '@/features/chat/components/QuickReplies'
import { MESSAGE_MAX } from '@/features/chat/display'
import type { Conversation } from '@/features/chat/types'
import { useTypingEmitter } from '@/features/chat/use-typing-emitter'
import { cn } from '@/lib/cn'

const MAX_HEIGHT_PX = 168
const COUNTER_FROM = MESSAGE_MAX - 200

type ComposerProps = { conversation: Conversation; onSend: (body: string) => void }

export function Composer({ conversation, onSend }: ComposerProps) {
  const hintId = useId()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [text, setText] = useState('')
  const { onActivity, stop } = useTypingEmitter(conversation._id)
  const blocked = conversation.blocked
  const body = text.trim()
  const over = text.length > MESSAGE_MAX
  const canSend = !blocked && body.length > 0 && !over

  const resize = () => {
    const element = textareaRef.current
    if (!element) return
    element.style.height = 'auto'
    element.style.height = `${Math.min(element.scrollHeight, MAX_HEIGHT_PX)}px`
  }

  const change = (value: string) => {
    setText(value)
    resize()
    if (value.trim()) onActivity()
    else stop()
  }

  const submit = () => {
    if (!canSend) return
    onSend(body)
    stop()
    setText('')
    requestAnimationFrame(resize)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
    event.preventDefault()
    submit()
  }

  const insert = (reply: string) => {
    const element = textareaRef.current
    const start = element?.selectionStart ?? text.length
    const end = element?.selectionEnd ?? text.length
    const next = `${text.slice(0, start)}${reply}${text.slice(end)}`
    setText(next)
    requestAnimationFrame(() => {
      resize()
      element?.focus()
      element?.setSelectionRange(start + reply.length, start + reply.length)
    })
  }

  if (blocked) {
    return (
      <p className="border-t border-divider px-5 py-4 text-center text-[14px] leading-5 text-text-3">
        This visitor is blocked, so you can’t reply. Unblock them to continue the conversation.
      </p>
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
      className="border-t border-divider px-2 pt-2 pb-2 sm:px-3"
    >
      <div className="flex items-end gap-1">
        <QuickReplies onPick={insert} />
        <textarea
          ref={textareaRef}
          value={text}
          rows={1}
          onChange={(event) => change(event.target.value)}
          onKeyDown={onKeyDown}
          onBlur={stop}
          placeholder="Write a reply"
          aria-label="Reply"
          aria-describedby={hintId}
          aria-invalid={over || undefined}
          className={cn(inputBase, 'min-h-11 resize-none px-3.5 py-2.5 leading-6')}
          style={{ maxHeight: MAX_HEIGHT_PX }}
        />
        <IconButton variant="primary" type="submit" label="Send message" icon={<SendHorizontal className="size-5" />} disabled={!canSend} />
      </div>
      <div id={hintId} className="flex items-center justify-between gap-3 px-2 pt-1 text-[12px] text-text-3">
        <span className="hidden sm:inline">Enter to send, Shift + Enter for a new line</span>
        {text.length >= COUNTER_FROM && (
          <span className={cn('ml-auto tabular-nums', over && 'font-semibold text-danger')} aria-live="polite">
            {text.length}/{MESSAGE_MAX}
          </span>
        )}
      </div>
    </form>
  )
}
