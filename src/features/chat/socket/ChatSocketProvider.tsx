import { useEffect, useEffectEvent, useMemo, useRef, useState, type ReactNode } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/store'
import { selectToken } from '@/features/auth/slice'
import { useSession } from '@/features/auth/use-session'
import { chatApi, useGetChatUnreadCountQuery } from '@/features/chat/api'
import {
  conversationUpserted,
  findCachedConversation,
  messagesReadByVisitor,
  messageUpserted,
  visitorPresenceChanged,
} from '@/features/chat/cache'
import { conversationName } from '@/features/chat/display'
import { ChatSocketContext, type ChatSocketApi } from '@/features/chat/socket/chat-socket-context'
import { createAdminSocket, retryDelay, SEND_TIMEOUT_MS, type AdminSocket } from '@/features/chat/socket/socket'
import { clearVisitorTyping, setVisitorTyping } from '@/features/chat/socket/typing-store'
import { useChatAlerts } from '@/features/chat/socket/use-chat-alerts'
import { useUnreadTitle } from '@/features/chat/socket/use-unread-title'
import type { ChatMessage, ConnectionState } from '@/features/chat/types'
import { isPageVisible } from '@/lib/use-page-visible'

export function ChatSocketProvider({ children }: { children: ReactNode }) {
  const token = useAppSelector(selectToken)
  const dispatch = useAppDispatch()
  const { signOut } = useSession()
  const alert = useChatAlerts()
  const { data: unreadCount = 0 } = useGetChatUnreadCountQuery()
  const [state, setState] = useState<ConnectionState>('connecting')
  const socketRef = useRef<AdminSocket | null>(null)
  const rooms = useRef(new Map<string, number>())
  const activeId = useRef<string | null>(null)
  useUnreadTitle(unreadCount)

  const onUnauthorized = useEffectEvent(() => signOut())

  const onIncoming = useEffectEvent((message: ChatMessage) => {
    if (message.from !== 'visitor') return
    setVisitorTyping(message.conversationId, false)
    if (activeId.current === message.conversationId && isPageVisible()) return
    const cached = dispatch((_, getState) => findCachedConversation(getState(), message.conversationId))
    alert(message, conversationName(cached))
  })

  useEffect(() => {
    if (!token) return
    const socket = createAdminSocket(token)
    socketRef.current = socket
    let connectedBefore = false
    let attempt = 0
    let retryTimer: number | undefined

    const retryLater = () => {
      setState('disconnected')
      window.clearTimeout(retryTimer)
      retryTimer = window.setTimeout(() => socket.connect(), retryDelay(attempt))
      attempt += 1
    }

    socket.on('connect', () => {
      attempt = 0
      setState('connected')
      rooms.current.forEach((_count, conversationId) => socket.emit('conversation:join', { conversationId }))
      if (connectedBefore) dispatch(chatApi.util.invalidateTags(['Conversation']))
      connectedBefore = true
    })
    socket.on('disconnect', (reason) => {
      clearVisitorTyping()
      if (reason === 'io client disconnect') return
      if (socket.active) setState('connecting')
      else retryLater()
    })
    socket.on('connect_error', (error) => {
      if (error.message === 'unauthorized') {
        onUnauthorized()
        return
      }
      if (socket.active) setState('connecting')
      else retryLater()
    })
    socket.on('conversation:upsert', (conversation) => dispatch(conversationUpserted(conversation)))
    socket.on('message:new', (message) => {
      dispatch(messageUpserted(message))
      onIncoming(message)
    })
    socket.on('message:read', (event) => dispatch(messagesReadByVisitor(event)))
    socket.on('typing', ({ conversationId, typing }) => setVisitorTyping(conversationId, typing))
    socket.on('visitor:presence', ({ conversationId, online }) =>
      dispatch(visitorPresenceChanged(conversationId, online)),
    )
    socket.connect()

    return () => {
      window.clearTimeout(retryTimer)
      socket.removeAllListeners()
      socket.disconnect()
      socketRef.current = null
      clearVisitorTyping()
    }
  }, [token, dispatch])

  const actions = useMemo<Omit<ChatSocketApi, 'state'>>(
    () => ({
      sendMessage: async (conversationId, body, clientId) => {
        const socket = socketRef.current
        if (!socket?.connected) return { ok: false, error: 'You’re offline. Reconnecting…' }
        try {
          return await socket.timeout(SEND_TIMEOUT_MS).emitWithAck('message:send', { conversationId, body, clientId })
        } catch {
          return { ok: false, error: 'The server didn’t confirm the message.' }
        }
      },
      setTyping: (conversationId, typing) => {
        const socket = socketRef.current
        if (socket?.connected) socket.emit('typing', { conversationId, typing })
      },
      openConversation: (conversationId) => {
        const count = rooms.current.get(conversationId) ?? 0
        rooms.current.set(conversationId, count + 1)
        if (count === 0 && socketRef.current?.connected) {
          socketRef.current.emit('conversation:join', { conversationId })
        }
        activeId.current = conversationId
        return () => {
          const remaining = (rooms.current.get(conversationId) ?? 1) - 1
          if (remaining > 0) rooms.current.set(conversationId, remaining)
          else {
            rooms.current.delete(conversationId)
            if (socketRef.current?.connected) socketRef.current.emit('conversation:leave', { conversationId })
          }
          if (activeId.current === conversationId) activeId.current = null
        }
      },
    }),
    [],
  )

  const api = useMemo<ChatSocketApi>(() => ({ state, ...actions }), [state, actions])

  return <ChatSocketContext value={api}>{children}</ChatSocketContext>
}
