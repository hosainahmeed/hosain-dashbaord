import type { ApiMeta } from '@/app/base-api'
import type { Visitor } from '@/features/visitors/types'

export type ChatSender = 'visitor' | 'admin'

export type ConversationStatus = 'open' | 'closed'

export type Conversation = {
  _id: string
  status: ConversationStatus
  blocked: boolean
  visitorName: string
  visitorEmail?: string | null
  visitorId?: string | null
  visitorObjectId?: string | null
  pagePath: string
  lastMessage: { body: string; from: ChatSender; at: string } | null
  unreadForAdmin: number
  unreadForVisitor: number
  visitorOnline: boolean
  lastVisitorSeenAt: string | null
  createdAt: string
  updatedAt: string
}

export type ChatMessage = {
  _id: string
  conversationId: string
  from: ChatSender
  body: string
  createdAt: string
  readAt: string | null
  clientId?: string
  sendState?: 'pending' | 'failed'
}

export type ConversationFilter = ConversationStatus | 'all'

export type ConversationListArgs = { status: ConversationFilter; unread: boolean; q: string }

export type ConversationPage = { items: Conversation[]; meta: ApiMeta }

export type ConversationDetail = {
  conversation: Conversation
  messages: ChatMessage[]
  visitor: Visitor | null
  hasEarlier: boolean
}

export type ConversationPatch = { status?: ConversationStatus; blocked?: boolean }

export type SendAck = { ok: true; message: ChatMessage } | { ok: false; error: string }

export type MessageReadEvent = { conversationId: string; upTo: string; readAt: string }

export type TypingEvent = { conversationId: string; typing: boolean }

export type PresenceEvent = { conversationId: string; online: boolean }

export type ConnectionState = 'connecting' | 'connected' | 'disconnected'
