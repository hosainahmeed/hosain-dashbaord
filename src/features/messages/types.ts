import type { ApiMeta } from '@/app/base-api'

export type MessageStatus = 'unread' | 'read' | 'archived'

export type Message = {
  _id: string
  name: string
  email: string
  company?: string
  subject?: string
  message: string
  status: MessageStatus
  ip?: string
  userAgent?: string
  createdAt: string
  updatedAt: string
}

export type MessageFilter = MessageStatus | 'all'

export type MessageListParams = {
  page: number
  limit: number
  status?: MessageStatus
  q?: string
}

export type MessageList = { items: Message[]; meta: ApiMeta }
