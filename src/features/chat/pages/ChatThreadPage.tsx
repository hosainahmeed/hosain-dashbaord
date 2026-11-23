import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { ErrorState, Skeleton } from '@/components/ui'
import { useGetConversationQuery, useMarkConversationReadMutation } from '@/features/chat/api'
import { Composer } from '@/features/chat/components/Composer'
import { MessageTimeline } from '@/features/chat/components/MessageTimeline'
import { ThreadHeader } from '@/features/chat/components/ThreadHeader'
import { conversationName } from '@/features/chat/display'
import { useChatSocket } from '@/features/chat/socket/chat-socket-context'
import { useSendMessage } from '@/features/chat/use-send-message'
import { usePageVisible } from '@/lib/use-page-visible'

function ThreadSkeleton() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-5" role="status" aria-label="Loading conversation">
      <Skeleton className="h-6 w-1/3" />
      <Skeleton className="h-4 w-1/4" />
      <Skeleton className="mt-6 h-10 w-2/3 rounded-[18px]" />
      <Skeleton className="h-10 w-1/2 self-end rounded-[18px]" />
      <Skeleton className="h-16 w-3/5 rounded-[18px]" />
    </div>
  )
}

export function ChatThreadPage() {
  const { id = '' } = useParams()
  const { data, error, isLoading, isFetching, refetch } = useGetConversationQuery(id)
  const { openConversation } = useChatSocket()
  const [markRead] = useMarkConversationReadMutation()
  const { send, retry } = useSendMessage(id)
  const visible = usePageVisible()
  const loaded = Boolean(data)
  const unread = data?.conversation.unreadForAdmin ?? 0

  useEffect(() => openConversation(id), [id, openConversation])

  useEffect(() => {
    if (loaded && visible && unread > 0) void markRead(id)
  }, [id, loaded, visible, unread, markRead])

  return (
    <section
      aria-label="Conversation"
      className="flex h-[calc(100dvh-3.25rem)] flex-col overflow-hidden rounded-[20px] bg-surface lg:h-full"
    >
      {isLoading ? (
        <ThreadSkeleton />
      ) : error || !data ? (
        <div className="flex flex-1 items-center justify-center">
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        </div>
      ) : (
        <>
          <ThreadHeader conversation={data.conversation} />
          <MessageTimeline
            key={id}
            conversationId={id}
            name={conversationName(data.conversation)}
            messages={data.messages}
            hasEarlier={data.hasEarlier}
            onRetry={retry}
          />
          <Composer key={id} conversation={data.conversation} onSend={send} />
        </>
      )}
    </section>
  )
}
