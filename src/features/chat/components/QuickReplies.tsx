import { MessageSquareText } from 'lucide-react'
import { useId, useRef, useState, type ToggleEvent } from 'react'
import { iconButtonStyles } from '@/components/ui'
import { preview } from '@/features/chat/display'
import { useGetSettingsQuery } from '@/features/settings/api'

const GUTTER = 16

export function QuickReplies({ onPick, disabled }: { onPick: (text: string) => void; disabled?: boolean }) {
  const panelId = `${useId()}-quick-replies`
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState({ bottom: 96, left: GUTTER })
  const { data: settings } = useGetSettingsQuery()
  const replies = (settings?.chat?.quickReplies ?? []).filter((reply) => reply.trim())

  if (!replies.length) return null

  const onBeforeToggle = (event: ToggleEvent<HTMLDivElement>) => {
    const rect = buttonRef.current?.getBoundingClientRect()
    if (event.newState !== 'open' || !rect) return
    const width = Math.min(360, window.innerWidth - GUTTER * 2)
    setPosition({
      bottom: window.innerHeight - rect.top + 8,
      left: Math.max(GUTTER, Math.min(rect.left, window.innerWidth - width - GUTTER)),
    })
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        popoverTarget={panelId}
        disabled={disabled}
        aria-expanded={open}
        aria-label="Quick replies"
        title="Quick replies"
        className={iconButtonStyles('ghost')}
      >
        <MessageSquareText className="size-5" aria-hidden="true" />
      </button>
      <div
        ref={panelRef}
        id={panelId}
        popover="auto"
        aria-label="Quick replies"
        onBeforeToggle={onBeforeToggle}
        onToggle={(event) => setOpen(event.newState === 'open')}
        style={{ bottom: position.bottom, left: position.left }}
        className="fixed inset-auto m-0 max-h-[min(360px,60dvh)] w-[min(360px,calc(100vw-32px))] overflow-y-auto overscroll-contain rounded-[20px] border-0 bg-surface-hover p-1.5 text-text shadow-[var(--shadow-overlay)] [&:not(:popover-open)]:hidden"
      >
        <p className="px-3 pt-2 pb-1 text-[12px] font-semibold text-text-3">Quick replies</p>
        <ul className="flex flex-col">
          {replies.map((reply, index) => (
            <li key={index}>
              <button
                type="button"
                onClick={() => {
                  panelRef.current?.hidePopover()
                  onPick(reply)
                }}
                className="flex min-h-11 w-full items-center rounded-[14px] px-3 py-2 text-left text-[14px] leading-5 text-text-2 hover:bg-fill hover:text-text"
              >
                {preview(reply, 140)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
