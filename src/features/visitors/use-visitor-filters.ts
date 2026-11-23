import { useSearchParams } from 'react-router-dom'
import type { VisitorFlag, VisitorListParams, VisitorSort } from '@/features/visitors/types'

const SORTS: VisitorSort[] = ['lastSeen', 'pageViews', 'duration']
export const VISITOR_FLAGS: VisitorFlag[] = ['online', 'identified', 'returning', 'cv']

type FilterKey = 'q' | 'country' | 'source' | 'sort' | 'page' | VisitorFlag

export function useVisitorFilters(limit: number) {
  const [params, setParams] = useSearchParams()
  const sortParam = params.get('sort') as VisitorSort | null
  const sort: VisitorSort = sortParam && SORTS.includes(sortParam) ? sortParam : 'lastSeen'
  const q = params.get('q') ?? ''
  const country = params.get('country') ?? ''
  const source = params.get('source') ?? ''
  const page = Math.max(1, Number(params.get('page')) || 1)
  const flags = Object.fromEntries(VISITOR_FLAGS.map((flag) => [flag, params.get(flag) === 'true'])) as Record<
    VisitorFlag,
    boolean
  >
  const filtering = Boolean(q || country || source) || VISITOR_FLAGS.some((flag) => flags[flag])

  const update = (patch: Partial<Record<FilterKey, string>>) => {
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

  const query: VisitorListParams = {
    page,
    limit,
    q: q || undefined,
    country: country || undefined,
    source: source || undefined,
    sort,
    ...flags,
  }

  return {
    q,
    country,
    source,
    sort,
    page,
    flags,
    filtering,
    query,
    setQuery: (value: string) => update({ q: value.trim(), page: '' }),
    setCountry: (value: string) => update({ country: value, page: '' }),
    setSource: (value: string) => update({ source: value, page: '' }),
    setSort: (value: VisitorSort) => update({ sort: value === 'lastSeen' ? '' : value, page: '' }),
    setFlag: (flag: VisitorFlag, value: boolean) => update({ [flag]: value ? 'true' : '', page: '' }),
    setPage: (value: number) => update({ page: value > 1 ? String(value) : '' }),
    clear: () => setParams({}, { replace: true }),
  }
}
