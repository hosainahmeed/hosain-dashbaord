import { Download, Link2, Mail, MessagesSquare, Repeat, type LucideIcon } from 'lucide-react'
import type { Notification, NotificationType } from '@/features/notifications/types'

export const NOTIFICATION_ICON: Record<NotificationType, LucideIcon> = {
  link_opened: Link2,
  cv_downloaded: Download,
  returning_visitor: Repeat,
  new_message: Mail,
  new_chat: MessagesSquare,
}

export function notificationTarget(notification: Notification): string {
  const { type, messageId, visitorId, trackedLinkId } = notification
  if (type === 'new_chat') return '/chat'
  if (type === 'new_message' && messageId) return `/messages/${messageId}`
  if (visitorId) return `/visitors/${visitorId}`
  if (messageId) return `/messages/${messageId}`
  if (trackedLinkId) return `/links?link=${trackedLinkId}`
  return '/notifications'
}
