import { useSyncExternalStore } from 'react'

const TYPING_TTL_MS = 6_000

const timers = new Map<string, number>()
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((listener) => listener())

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function setVisitorTyping(conversationId: string, typing: boolean) {
  const had = timers.has(conversationId)
  window.clearTimeout(timers.get(conversationId))
  timers.delete(conversationId)
  if (typing) {
    timers.set(
      conversationId,
      window.setTimeout(() => setVisitorTyping(conversationId, false), TYPING_TTL_MS),
    )
  }
  if (had !== typing) emit()
}

export function clearVisitorTyping() {
  timers.forEach((timer) => window.clearTimeout(timer))
  timers.clear()
  emit()
}

export function useVisitorTyping(conversationId: string): boolean {
  return useSyncExternalStore(
    subscribe,
    () => timers.has(conversationId),
    () => false,
  )
}
