import { Outlet, useMatch } from 'react-router-dom'
import { PageHeader } from '@/components/ui'
import { MessageList } from '@/features/messages/components/MessageList'
import { cn } from '@/lib/cn'

export function MessagesPage() {
  const detailOpen = Boolean(useMatch('/messages/:id'))

  return (
    <>
      <PageHeader
        title="Messages"
        description="Enquiries from your contact form"
        className={cn(detailOpen && 'hidden lg:block')}
      />
      <div className="lg:grid lg:grid-cols-[minmax(320px,400px)_minmax(0,1fr)] lg:items-start lg:gap-6">
        <div className={cn(detailOpen && 'hidden lg:block')}>
          <MessageList />
        </div>
        <div className={cn('scrollbar-thin pt-4 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto lg:rounded-[20px] lg:pt-0', !detailOpen && 'hidden lg:block')}>
          <Outlet />
        </div>
      </div>
    </>
  )
}
