import type { ApiMeta } from '@/app/base-api'

export type NotificationType = 'link_opened' | 'cv_downloaded' | 'returning_visitor' | 'new_message' | 'new_chat'

export type Notification = {
  _id: string
  type: NotificationType
  title: string
  body: string
  visitorId?: string | null
  trackedLinkId?: string | null
  messageId?: string | null
  read: boolean
  emailed: boolean
  createdAt: string
}

export type NotificationListParams = { page: number; limit: number; unread?: boolean }

export type NotificationList = { items: Notification[]; meta: ApiMeta }
