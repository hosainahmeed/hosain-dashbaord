import { Outlet, useMatch } from 'react-router-dom'
import { PageHeader } from '@/components/ui'
import { ChatAlertControls } from '@/features/chat/components/ChatAlertControls'
import { ConversationList } from '@/features/chat/components/ConversationList'
import { cn } from '@/lib/cn'

export function ChatPage() {
  const threadOpen = Boolean(useMatch('/chat/:id'))

  return (
    <>
      <PageHeader
        title="Live chat"
        description="Real-time conversations with visitors on your site"
        actions={<ChatAlertControls />}
        className={cn(threadOpen && 'hidden lg:block')}
      />
      <div className="lg:grid lg:h-[calc(100dvh-9rem)] lg:grid-cols-[minmax(320px,400px)_minmax(0,1fr)] lg:gap-6">
        <div className={cn('min-h-0', threadOpen && 'hidden lg:block')}>
          <ConversationList />
        </div>
        <div className={cn('min-h-0 pt-3 lg:pt-0', !threadOpen && 'hidden lg:block')}>
          <Outlet />
        </div>
      </div>
    </>
  )
}
