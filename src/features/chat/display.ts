import type { Conversation } from '@/features/chat/types'
import { formatDate, formatRelative } from '@/lib/format'

export const MESSAGE_MAX = 2000

export function preview(text: string, max = 80): string {
  const line = text.replace(/\s+/g, ' ').trim()
  return line.length > max ? `${line.slice(0, max - 1)}…` : line
}

export function conversationName(conversation: Pick<Conversation, 'visitorName'> | undefined): string {
  return conversation?.visitorName?.trim() || 'Visitor'
}

export function presenceLabel(conversation: Conversation): string {
  if (conversation.visitorOnline) return 'Online now'
  if (conversation.lastVisitorSeenAt) return `Last seen ${formatRelative(conversation.lastVisitorSeenAt)}`
  return 'Offline'
}

const dayKey = (value: string) => {
  const date = new Date(value)
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
}

export const sameDay = (a: string, b: string) => dayKey(a) === dayKey(b)

export function dayLabel(value: string): string {
  const now = new Date()
  if (sameDay(value, now.toISOString())) return 'Today'
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (sameDay(value, yesterday.toISOString())) return 'Yesterday'
  return formatDate(value)
}

export const newClientId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
