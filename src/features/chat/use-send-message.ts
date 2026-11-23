import { useCallback } from 'react'
import { useAppDispatch } from '@/app/store'
import { messageSendFailed, messageUpserted } from '@/features/chat/cache'
import { newClientId } from '@/features/chat/display'
import { useChatSocket } from '@/features/chat/socket/chat-socket-context'
import type { ChatMessage } from '@/features/chat/types'

export function useSendMessage(conversationId: string) {
  const dispatch = useAppDispatch()
  const { sendMessage } = useChatSocket()

  const deliver = useCallback(
    async (body: string, clientId: string) => {
      const ack = await sendMessage(conversationId, body, clientId)
      if (ack.ok) dispatch(messageUpserted({ ...ack.message, clientId }))
      else dispatch(messageSendFailed(conversationId, clientId))
    },
    [conversationId, dispatch, sendMessage],
  )

  const send = useCallback(
    (body: string) => {
      const clientId = newClientId()
      dispatch(
        messageUpserted({
          _id: clientId,
          clientId,
          conversationId,
          from: 'admin',
          body,
          createdAt: new Date().toISOString(),
          readAt: null,
          sendState: 'pending',
        }),
      )
      void deliver(body, clientId)
    },
    [conversationId, deliver, dispatch],
  )

  const retry = useCallback(
    (message: ChatMessage) => {
      const clientId = message.clientId ?? message._id
      dispatch(messageUpserted({ ...message, clientId, sendState: 'pending' }))
      void deliver(message.body, clientId)
    },
    [deliver, dispatch],
  )

  return { send, retry }
}
