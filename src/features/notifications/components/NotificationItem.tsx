import { Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useMarkNotificationReadMutation } from '@/features/notifications/api'
import { NOTIFICATION_ICON, notificationTarget } from '@/features/notifications/notification-meta'
import type { Notification } from '@/features/notifications/types'
import { cn } from '@/lib/cn'
import { formatRelative } from '@/lib/format'

type NotificationItemProps = { notification: Notification; onOpen?: () => void }

export function NotificationItem({ notification, onOpen }: NotificationItemProps) {
  const [markRead] = useMarkNotificationReadMutation()
  const unread = !notification.read
  const Icon = NOTIFICATION_ICON[notification.type] ?? Bell

  const open = () => {
    if (unread) markRead({ id: notification._id, read: true })
    onOpen?.()
  }

  return (
    <Link
      to={notificationTarget(notification)}
      onClick={open}
      className="flex items-start gap-3 rounded-[14px] px-3 py-3 transition-colors duration-150 hover:bg-fill"
    >
      <Icon aria-hidden="true" className={cn('mt-0.5 size-[18px] shrink-0', unread ? 'text-accent' : 'text-text-3')} />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline gap-2">
          <span className={cn('min-w-0 flex-1 text-[14px] leading-5', unread ? 'font-semibold text-text' : 'font-medium text-text-2')}>
            {notification.title}
          </span>
          <time dateTime={notification.createdAt} className="shrink-0 text-[12px] text-text-3">
            {formatRelative(notification.createdAt)}
          </time>
        </span>
        {notification.body && notification.body !== notification.title && (
          <span className="mt-0.5 line-clamp-2 block text-[13px] leading-5 text-text-3">{notification.body}</span>
        )}
      </span>
      <span
        aria-hidden="true"
        className={cn('mt-1.5 size-2 shrink-0 rounded-full', unread ? 'bg-accent' : 'bg-transparent')}
      />
      {unread && <span className="sr-only">(unread)</span>}
    </Link>
  )
}
