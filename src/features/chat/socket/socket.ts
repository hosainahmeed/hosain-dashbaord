import { io, type Socket } from 'socket.io-client'
import type {
  ChatMessage,
  Conversation,
  MessageReadEvent,
  PresenceEvent,
  SendAck,
  TypingEvent,
} from '@/features/chat/types'
import { API_BASE_URL } from '@/lib/env'

type ServerEvents = {
  'conversation:upsert': (conversation: Conversation) => void
  'message:new': (message: ChatMessage) => void
  'message:read': (event: MessageReadEvent) => void
  typing: (event: TypingEvent) => void
  'visitor:presence': (event: PresenceEvent) => void
}

type ClientEvents = {
  'conversation:join': (payload: { conversationId: string }) => void
  'conversation:leave': (payload: { conversationId: string }) => void
  'message:send': (
    payload: { conversationId: string; body: string; clientId: string },
    ack: (response: SendAck) => void,
  ) => void
  typing: (payload: TypingEvent) => void
}

export type AdminSocket = Socket<ServerEvents, ClientEvents>

export const SEND_TIMEOUT_MS = 10_000

function adminNamespaceUrl(): string {
  try {
    return `${new URL(API_BASE_URL).origin}/admin`
  } catch {
    return '/admin'
  }
}

export function createAdminSocket(token: string): AdminSocket {
  return io(adminNamespaceUrl(), {
    auth: { token },
    autoConnect: false,
    reconnection: true,
    reconnectionDelay: 1_000,
    reconnectionDelayMax: 30_000,
    randomizationFactor: 0.5,
  })
}

export const retryDelay = (attempt: number) => Math.min(30_000, 1_000 * 2 ** attempt) * (0.75 + Math.random() * 0.5)
