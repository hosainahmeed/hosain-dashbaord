import { useCallback, useEffect, useRef } from 'react'
import { useChatSocket } from '@/features/chat/socket/chat-socket-context'

const IDLE_MS = 2_000
const RESEND_MS = 3_000

export function useTypingEmitter(conversationId: string) {
  const { setTyping } = useChatSocket()
  const typing = useRef(false)
  const lastSent = useRef(0)
  const idleTimer = useRef<number | undefined>(undefined)

  const stop = useCallback(() => {
    window.clearTimeout(idleTimer.current)
    if (!typing.current) return
    typing.current = false
    setTyping(conversationId, false)
  }, [conversationId, setTyping])

  const onActivity = useCallback(() => {
    const now = Date.now()
    if (!typing.current || now - lastSent.current > RESEND_MS) {
      typing.current = true
      lastSent.current = now
      setTyping(conversationId, true)
    }
    window.clearTimeout(idleTimer.current)
    idleTimer.current = window.setTimeout(stop, IDLE_MS)
  }, [conversationId, setTyping, stop])

  useEffect(() => stop, [stop])

  return { onActivity, stop }
}
