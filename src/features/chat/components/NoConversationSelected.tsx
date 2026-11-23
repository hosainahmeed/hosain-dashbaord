import { MessagesSquare } from 'lucide-react'
import { EmptyState } from '@/components/ui'

export function NoConversationSelected() {
  return (
    <div className="flex h-full items-center justify-center rounded-[20px] bg-surface">
      <EmptyState
        icon={<MessagesSquare />}
        title="Select a conversation"
        description="Choose a chat from the list to read and reply in real time."
      />
    </div>
  )
}
