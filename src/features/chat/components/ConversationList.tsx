import { MailWarning, MessagesSquare, Search } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button, EmptyState, ErrorState, Input, SkeletonRows, Tabs, ToggleChip } from '@/components/ui'
import { useGetChatUnreadCountQuery, useGetConversationsInfiniteQuery } from '@/features/chat/api'
import { ConversationRow } from '@/features/chat/components/ConversationRow'
import type { Conversation, ConversationFilter } from '@/features/chat/types'
import { useChatFilters } from '@/features/chat/use-chat-filters'

const EMPTY_COPY: Record<ConversationFilter, string> = {
  open: 'No open chats. New conversations from your site appear here instantly.',
  closed: 'No closed chats.',
  all: 'No chats yet. They’ll appear here when a visitor starts one from your site.',
}

function uniqueById(pages: { items: Conversation[] }[]): Conversation[] {
  const seen = new Set<string>()
  return pages.flatMap((page) =>
    page.items.filter((item) => {
      if (seen.has(item._id)) return false
      seen.add(item._id)
      return true
    }),
  )
}

export function ConversationList() {
  const filters = useChatFilters()
  const [draft, setDraft] = useState(filters.q)
  const timer = useRef<number | undefined>(undefined)
  const { data: unreadCount } = useGetChatUnreadCountQuery()
  const { data, error, isLoading, isFetching, isFetchingNextPage, hasNextPage, fetchNextPage, refetch } =
    useGetConversationsInfiniteQuery({ status: filters.status, unread: filters.unread, q: filters.q })
  const conversations = data ? uniqueById(data.pages) : []
  const filtered = Boolean(filters.q || filters.unread)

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
    <div className="flex min-h-0 flex-col gap-3 lg:h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Tabs
          ariaLabel="Conversation status"
          value={filters.status}
          onChange={filters.setStatus}
          tabs={[
            { value: 'open', label: 'Open' },
            { value: 'closed', label: 'Closed' },
            { value: 'all', label: 'All' },
          ]}
        />
        <ToggleChip pressed={filters.unread} onPressedChange={filters.setUnread} icon={<MailWarning />}>
          Unread{unreadCount ? ` (${unreadCount})` : ''}
        </ToggleChip>
      </div>
      <Input
        type="search"
        value={draft}
        onChange={(event) => onSearch(event.target.value)}
        placeholder="Search name, email or message"
        aria-label="Search chats"
        leading={<Search className="size-4" />}
      />
      <div className="scrollbar-thin min-h-0 flex-1 rounded-[20px] bg-surface p-2 lg:overflow-y-auto" aria-busy={isFetching}>
        {isLoading ? (
          <SkeletonRows rows={6} className="px-2" />
        ) : error ? (
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        ) : !conversations.length ? (
          <EmptyState
            icon={<MessagesSquare />}
            title={filtered ? 'No matching chats' : 'No conversations'}
            description={filtered ? 'Try a different search or filter.' : EMPTY_COPY[filters.status]}
          />
        ) : (
          <>
            <ul className="flex flex-col gap-0.5">
              {conversations.map((conversation) => (
                <li key={conversation._id}>
                  <ConversationRow conversation={conversation} search={filters.search} />
                </li>
              ))}
            </ul>
            {hasNextPage && (
              <Button
                variant="ghost"
                fullWidth
                loading={isFetchingNextPage}
                onClick={() => fetchNextPage()}
                className="mt-1"
              >
                Load more
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
