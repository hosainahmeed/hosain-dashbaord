import { Bell } from 'lucide-react'
import { useId, useRef, useState, type ToggleEvent } from 'react'
import { iconButtonStyles } from '@/components/ui'
import { useGetUnreadNotificationCountQuery } from '@/features/notifications/api'
import { NotificationPanel } from '@/features/notifications/components/NotificationPanel'
import { cn } from '@/lib/cn'

const GUTTER = 16

export function NotificationBell() {
  const panelId = `${useId()}-notifications`
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState({ top: 64, right: GUTTER })
  const { data: count = 0 } = useGetUnreadNotificationCountQuery(undefined, {
    pollingInterval: 30_000,
    skipPollingIfUnfocused: true,
  })

  const onBeforeToggle = (event: ToggleEvent<HTMLDivElement>) => {
    const rect = buttonRef.current?.getBoundingClientRect()
    if (event.newState !== 'open' || !rect) return
    setPosition({ top: rect.bottom + 8, right: Math.max(GUTTER, window.innerWidth - rect.right) })
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        popoverTarget={panelId}
        aria-expanded={open}
        aria-label={count > 0 ? `Notifications, ${count} unread` : 'Notifications'}
        title="Notifications"
        className={cn(iconButtonStyles('ghost'), 'relative -mr-2')}
      >
        <Bell className="size-5" aria-hidden="true" />
        {count > 0 && (
          <span
            aria-hidden="true"
            className="absolute top-1 right-0.5 min-w-[18px] rounded-full bg-accent px-1 text-center text-[11px] leading-[18px] font-semibold tabular-nums text-on-accent"
          >
            {count > 99 ? '99+' : count}
          </span>
        )}
      </button>
      <div
        ref={panelRef}
        id={panelId}
        popover="auto"
        aria-label="Notifications"
        onBeforeToggle={onBeforeToggle}
        onToggle={(event) => setOpen(event.newState === 'open')}
        style={{ top: position.top, right: position.right }}
        className="fixed inset-auto m-0 w-[min(400px,calc(100vw-32px))] overflow-hidden rounded-[20px] border-0 bg-surface p-0 text-text shadow-[var(--shadow-overlay)] [&:not(:popover-open)]:hidden"
      >
        {open && <NotificationPanel unreadCount={count} onNavigate={() => panelRef.current?.hidePopover()} />}
      </div>
    </>
  )
}
