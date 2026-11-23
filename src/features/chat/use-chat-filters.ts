import { useSearchParams } from 'react-router-dom'
import type { ConversationFilter } from '@/features/chat/types'

const FILTERS: ConversationFilter[] = ['open', 'closed', 'all']

export function useChatFilters() {
  const [params, setParams] = useSearchParams()
  const tabParam = params.get('tab') as ConversationFilter | null
  const status: ConversationFilter = tabParam && FILTERS.includes(tabParam) ? tabParam : 'open'
  const unread = params.get('unread') === '1'
  const q = params.get('q') ?? ''

  const update = (patch: Partial<Record<'tab' | 'unread' | 'q', string>>) => {
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        for (const [key, value] of Object.entries(patch)) {
          if (value) next.set(key, value)
          else next.delete(key)
        }
        return next
      },
      { replace: true },
    )
  }

  const search = params.toString()

  return {
    status,
    unread,
    q,
    search: search ? `?${search}` : '',
    setStatus: (value: ConversationFilter) => update({ tab: value === 'open' ? '' : value }),
    setUnread: (value: boolean) => update({ unread: value ? '1' : '' }),
    setQuery: (value: string) => update({ q: value.trim() }),
  }
}
