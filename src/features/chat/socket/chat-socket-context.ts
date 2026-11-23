import { createContext, useContext } from 'react'
import type { ConnectionState, SendAck } from '@/features/chat/types'

export type ChatSocketApi = {
  state: ConnectionState
  sendMessage: (conversationId: string, body: string, clientId: string) => Promise<SendAck>
  setTyping: (conversationId: string, typing: boolean) => void
  openConversation: (conversationId: string) => () => void
}

export const ChatSocketContext = createContext<ChatSocketApi | null>(null)

export function useChatSocket(): ChatSocketApi {
  const context = useContext(ChatSocketContext)
  if (!context) throw new Error('useChatSocket must be used inside ChatSocketProvider')
  return context
}
