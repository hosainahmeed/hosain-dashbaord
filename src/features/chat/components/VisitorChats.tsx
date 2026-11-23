import { Card } from '@/components/ui'
import { useGetConversationsInfiniteQuery } from '@/features/chat/api'
import { ConversationRow } from '@/features/chat/components/ConversationRow'

const ALL = { status: 'all', unread: false, q: '' } as const

export function VisitorChats({ visitorId }: { visitorId: string }) {
  const { data } = useGetConversationsInfiniteQuery(ALL)
  const conversations = (data?.pages[0]?.items ?? []).filter((item) => item.visitorObjectId === visitorId)
  if (!conversations.length) return null

  return (
    <Card title="Chat" description="Live chat conversations with this visitor." bodyClassName="-mx-3">
      <ul className="flex flex-col gap-0.5">
        {conversations.map((conversation) => (
          <li key={conversation._id}>
            <ConversationRow conversation={conversation} search="" />
          </li>
        ))}
      </ul>
    </Card>
  )
}
