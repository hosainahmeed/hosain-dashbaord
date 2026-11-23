import { useSearchParams } from 'react-router-dom'
import type { MessageFilter, MessageStatus } from '@/features/messages/types'

const FILTERS: MessageFilter[] = ['unread', 'read', 'archived', 'all']

export function useMessageFilters() {
  const [params, setParams] = useSearchParams()
  const tabParam = params.get('tab') as MessageFilter | null
  const tab: MessageFilter = tabParam && FILTERS.includes(tabParam) ? tabParam : 'unread'
  const q = params.get('q') ?? ''
  const page = Math.max(1, Number(params.get('page')) || 1)

  const update = (patch: Partial<Record<'tab' | 'q' | 'page', string>>) => {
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

  const status: MessageStatus | undefined = tab === 'all' ? undefined : tab
  const search = params.toString()

  return {
    tab,
    q,
    page,
    status,
    search: search ? `?${search}` : '',
    setTab: (value: MessageFilter) => update({ tab: value, page: '' }),
    setQuery: (value: string) => update({ q: value.trim(), page: '' }),
    setPage: (value: number) => update({ page: value > 1 ? String(value) : '' }),
  }
}
