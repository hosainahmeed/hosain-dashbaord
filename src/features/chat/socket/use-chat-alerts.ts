import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/components/ui'
import { playChatSound, isChatSoundEnabled } from '@/features/chat/socket/chat-sound'
import { showDesktopNotification } from '@/features/chat/socket/desktop-notifications'
import { preview } from '@/features/chat/display'
import type { ChatMessage } from '@/features/chat/types'
import { isPageVisible } from '@/lib/use-page-visible'

export function useChatAlerts() {
  const toast = useToast()
  const navigate = useNavigate()

  return useCallback(
    (message: ChatMessage, name: string) => {
      const path = `/chat/${message.conversationId}`
      const text = preview(message.body)
      if (isChatSoundEnabled()) playChatSound()
      if (isPageVisible()) {
        toast.info(`${name}: ${text}`, { action: { label: 'Open', onAction: () => navigate(path) } })
        return
      }
      showDesktopNotification({
        title: `${name} sent a chat message`,
        body: text,
        tag: `chat-${message.conversationId}`,
        onClick: () => navigate(path),
      })
    },
    [navigate, toast],
  )
}
