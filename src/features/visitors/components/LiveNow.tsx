import { RotateCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button, Skeleton } from '@/components/ui'
import { CountryCode } from '@/features/visitors/components/CountryCode'
import { visitorName } from '@/features/visitors/display'
import type { LiveVisitor } from '@/features/visitors/types'

type LiveNowProps = {
  visitors: LiveVisitor[] | undefined
  error: unknown
  loading: boolean
  retrying: boolean
  onRetry: () => void
}

export function LiveNow({ visitors, error, loading, retrying, onRetry }: LiveNowProps) {
  return (
    <section aria-labelledby="live-now-title" className="rounded-[20px] bg-surface p-4 sm:p-5">
      <h2 id="live-now-title" className="mb-3 flex items-center gap-2 text-[15px] font-semibold text-text">
        <span aria-hidden="true" className="size-2 rounded-full bg-success" />
        Live now
        {visitors && visitors.length > 0 && (
          <span className="text-[13px] font-medium tabular-nums text-text-3">{visitors.length}</span>
        )}
      </h2>
      {loading ? (
        <div className="flex gap-2" role="status" aria-label="Loading live visitors">
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton key={index} className="h-14 w-48 rounded-[14px]" />
          ))}
        </div>
      ) : error ? (
        <div role="alert" className="flex flex-wrap items-center gap-3 text-[14px] text-text-3">
          Couldn’t load live visitors.
          <Button variant="ghost" icon={<RotateCw className="size-4" />} loading={retrying} onClick={onRetry}>
            Try again
          </Button>
        </div>
      ) : !visitors?.length ? (
        <p className="text-[14px] text-text-3">No one is on your site right now.</p>
      ) : (
        <ul className="scrollbar-thin -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" aria-live="polite">
          {visitors.map((visitor) => (
            <li key={visitor._id} className="shrink-0">
              <Link
                to={`/visitors/${visitor._id}`}
                className="flex w-56 flex-col gap-1 rounded-[14px] bg-fill px-3.5 py-2.5 transition-colors duration-150 hover:bg-fill-hover"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span className="truncate text-[14px] font-semibold text-text">{visitorName(visitor)}</span>
                  <CountryCode code={visitor.geo.countryCode} name={visitor.geo.country} className="ml-auto" />
                </span>
                <span className="truncate font-mono text-[12px] text-text-3">{visitor.currentPath || '/'}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
