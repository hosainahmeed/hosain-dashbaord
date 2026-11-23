import { Inbox, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { EmptyState, ErrorState, Input, Pagination, SkeletonRows, Tabs } from '@/components/ui'
import { useGetMessagesQuery, useGetUnreadCountQuery } from '@/features/messages/api'
import { MessageListItem } from '@/features/messages/components/MessageListItem'
import { useMessageFilters } from '@/features/messages/use-message-filters'
import type { MessageFilter } from '@/features/messages/types'

const PAGE_SIZE = 20

const EMPTY_COPY: Record<MessageFilter, string> = {
  unread: 'You’re all caught up.',
  read: 'No read messages.',
  archived: 'Nothing archived.',
  all: 'No messages yet. They’ll appear here when someone uses your contact form.',
}

export function MessageList() {
  const filters = useMessageFilters()
  const [draft, setDraft] = useState(filters.q)
  const timer = useRef<number | undefined>(undefined)
  const { data: unreadCount } = useGetUnreadCountQuery()
  const { data, error, isLoading, isFetching, refetch } = useGetMessagesQuery({
    page: filters.page,
    limit: PAGE_SIZE,
    status: filters.status,
    q: filters.q || undefined,
  })

  useEffect(() => {
    const pending = timer
    return () => window.clearTimeout(pending.current)
  }, [])

  const onSearch = (value: string) => {
    setDraft(value)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => filters.setQuery(value), 300)
  }

  return (
    <div className="flex flex-col gap-3">
      <Tabs
        ariaLabel="Message status"
        value={filters.tab}
        onChange={filters.setTab}
        tabs={[
          { value: 'unread', label: 'Unread', count: unreadCount },
          { value: 'read', label: 'Read' },
          { value: 'archived', label: 'Archived' },
          { value: 'all', label: 'All' },
        ]}
      />
      <Input
        type="search"
        value={draft}
        onChange={(event) => onSearch(event.target.value)}
        placeholder="Search name, email or subject"
        aria-label="Search messages"
        leading={<Search className="size-4" />}
      />
      <div className="rounded-[20px] bg-surface p-2" aria-busy={isFetching}>
        {isLoading ? (
          <SkeletonRows rows={6} className="px-2" />
        ) : error ? (
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        ) : !data?.items.length ? (
          <EmptyState
            icon={<Inbox />}
            title={filters.q ? 'No matching messages' : 'Inbox is empty'}
            description={filters.q ? 'Try a different search.' : EMPTY_COPY[filters.tab]}
          />
        ) : (
          <ul className="flex flex-col gap-0.5">
            {data.items.map((message) => (
              <li key={message._id}>
                <MessageListItem message={message} search={filters.search} />
              </li>
            ))}
          </ul>
        )}
      </div>
      {data && (
        <Pagination page={data.meta.page} totalPages={data.meta.totalPages} onChange={filters.setPage} />
      )}
    </div>
  )
}
