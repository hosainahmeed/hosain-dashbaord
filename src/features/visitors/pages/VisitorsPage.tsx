import { Link2, Users } from 'lucide-react'
import { useMemo } from 'react'
import { Button, Card, EmptyState, ErrorState, LinkButton, PageHeader, Pagination, SkeletonRows } from '@/components/ui'
import { useGetLiveVisitorsQuery, useGetVisitorsQuery } from '@/features/visitors/api'
import { LiveNow } from '@/features/visitors/components/LiveNow'
import { VisitorFilters } from '@/features/visitors/components/VisitorFilters'
import { VISITOR_GRID, VisitorRow } from '@/features/visitors/components/VisitorRow'
import { VisitorStats } from '@/features/visitors/components/VisitorStats'
import { hostOf } from '@/features/visitors/display'
import type { Visitor } from '@/features/visitors/types'
import { useVisitorFilters } from '@/features/visitors/use-visitor-filters'
import { formatNumber } from '@/lib/format'

const PAGE_SIZE = 20

function optionsFrom(entries: [string, string][], selected: string) {
  const map = new Map(entries)
  if (selected && !map.has(selected)) map.set(selected, selected)
  return [...map].map(([value, label]) => ({ value, label })).sort((a, b) => a.label.localeCompare(b.label))
}

export function VisitorsPage() {
  const filters = useVisitorFilters(PAGE_SIZE)
  const { data, error, isLoading, isFetching, refetch } = useGetVisitorsQuery(filters.query)
  const live = useGetLiveVisitorsQuery(undefined, { pollingInterval: 15_000, skipPollingIfUnfocused: true })

  const seen = useMemo<Visitor[]>(() => [...(data?.items ?? []), ...(live.data ?? [])], [data, live.data])
  const countries = useMemo(
    () =>
      optionsFrom(
        seen.flatMap((v) =>
          v.geo.countryCode ? [[v.geo.countryCode, v.geo.country ?? v.geo.countryCode] as [string, string]] : [],
        ),
        filters.country,
      ),
    [seen, filters.country],
  )
  const sources = useMemo(() => {
    const hosts = seen.flatMap((v) => {
      const host = hostOf(v.firstReferrer)
      return host ? [[host, host] as [string, string]] : []
    })
    const options = optionsFrom(hosts, filters.source === 'direct' ? '' : filters.source)
    return [{ value: 'direct', label: 'Direct' }, ...options]
  }, [seen, filters.source])

  return (
    <>
      <PageHeader
        title="Visitors"
        description={data ? `${formatNumber(data.meta.total)} visitors who accepted analytics` : 'Who is looking at your work'}
        actions={
          <LinkButton to="/links" variant="ghost" icon={<Link2 className="size-4" />} className="hidden sm:inline-flex">
            Tracked links
          </LinkButton>
        }
      />
      <div className="flex flex-col gap-4">
        <VisitorStats online={live.data?.length} />
        <LiveNow
          visitors={live.data}
          error={live.error}
          loading={live.isLoading}
          retrying={live.isFetching}
          onRetry={live.refetch}
        />
        <VisitorFilters filters={filters} countries={countries} sources={sources} />

        {isLoading ? (
          <Card>
            <SkeletonRows rows={6} />
          </Card>
        ) : error ? (
          <Card>
            <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
          </Card>
        ) : !data?.items.length ? (
          <Card>
            {filters.filtering ? (
              <EmptyState
                title="No matching visitors"
                description="Try a different search or clear the filters."
                action={<Button onClick={filters.clear}>Clear filters</Button>}
              />
            ) : (
              <EmptyState
                icon={<Users />}
                title="No visitors yet"
                description="Visitors appear here after they accept analytics on your site. Send a tracked link to know who is who."
                action={<LinkButton to="/links">Create a tracked link</LinkButton>}
              />
            )}
          </Card>
        ) : (
          <div
            aria-busy={isFetching}
            className={`flex flex-col gap-2 transition-opacity xl:gap-0.5 xl:rounded-[20px] xl:bg-surface xl:p-3 ${isFetching ? 'opacity-70' : ''}`}
          >
            <div
              aria-hidden="true"
              className={`hidden px-3 pt-1 pb-2 text-[12px] font-medium tracking-wide text-text-3 uppercase ${VISITOR_GRID}`}
            >
              <span>Visitor</span>
              <span>Device</span>
              <span>Source</span>
              <span className="text-right">Pages</span>
              <span className="text-right">Time</span>
              <span className="text-right">Last seen</span>
            </div>
            <ul className="flex flex-col gap-2 xl:gap-0.5">
              {data.items.map((visitor) => (
                <li key={visitor._id}>
                  <VisitorRow visitor={visitor} />
                </li>
              ))}
            </ul>
          </div>
        )}
        {data && <Pagination page={data.meta.page} totalPages={data.meta.totalPages} onChange={filters.setPage} />}
      </div>
    </>
  )
}
