import { ArrowRight, ChevronDown } from 'lucide-react'
import { useMemo, type ReactNode } from 'react'
import { SessionEventRow } from '@/features/visitors/components/SessionEventRow'
import { deviceLabel, placeLabel, sourceLabel, utmLabel } from '@/features/visitors/display'
import { buildTimeline } from '@/features/visitors/session-timeline'
import type { SessionWithEvents } from '@/features/visitors/types'
import type { ProjectLookup } from '@/features/visitors/use-project-lookup'
import { formatDateTime, formatDuration } from '@/lib/format'

type SessionItemProps = { session: SessionWithEvents; defaultOpen: boolean; lookupProject: ProjectLookup }

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="text-text-3">{label}</dt>
      <dd className="min-w-0 text-text-2 [overflow-wrap:anywhere]">{children}</dd>
    </>
  )
}

export function SessionItem({ session, defaultOpen, lookupProject }: SessionItemProps) {
  const timeline = useMemo(() => buildTimeline(session.events), [session.events])
  const utm = utmLabel(session.utm)
  const network = [session.network.org, placeLabel(session.geo)].filter(Boolean).join(' · ')

  return (
    <details open={defaultOpen} className="group rounded-[16px] bg-fill">
      <summary className="flex min-h-11 cursor-pointer list-none items-start gap-3 rounded-[16px] px-4 py-3 hover:bg-fill-hover [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-baseline gap-x-2 text-[14px] font-semibold text-text">
            <time dateTime={session.startedAt}>{formatDateTime(session.startedAt)}</time>
            <span className="text-[13px] font-medium text-text-3">
              {formatDuration(session.durationMs)} · {session.pageCount} {session.pageCount === 1 ? 'page' : 'pages'}
            </span>
          </p>
          <p className="mt-1 flex min-w-0 items-center gap-1.5 font-mono text-[12px] text-text-3">
            <span className="truncate">{session.entryPath}</span>
            <ArrowRight className="size-3 shrink-0" aria-label="to" />
            <span className="truncate">{session.exitPath || session.currentPath}</span>
          </p>
        </div>
        <ChevronDown
          aria-hidden="true"
          className="mt-1 size-4 shrink-0 text-text-3 transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="flex flex-col gap-4 px-4 pt-1 pb-4">
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-[13px]">
          <Row label="Source">{sourceLabel(session.referrerHost ?? session.referrer, null)}</Row>
          {session.referrer && <Row label="Referrer">{session.referrer}</Row>}
          {utm && <Row label="Campaign">{utm}</Row>}
          {session.trackedLinkCode && <Row label="Tracked link">{session.trackedLinkCode}</Row>}
          <Row label="IP">
            {session.ip ? <span className="font-mono">{session.ip}</span> : <span className="text-text-3">Hidden after 30 days</span>}
          </Row>
          <Row label="Network">{network}</Row>
          <Row label="Device">
            {deviceLabel(session.device)}
            {session.device.screen && ` · ${session.device.screen}`}
          </Row>
        </dl>
        {timeline.length ? (
          <ol aria-label="Activity" className="flex flex-col divide-y divide-divider">
            {timeline.map((item) => (
              <SessionEventRow key={item._id} item={item} lookupProject={lookupProject} />
            ))}
          </ol>
        ) : (
          <p className="text-[13px] text-text-3">No activity recorded for this session.</p>
        )}
      </div>
    </details>
  )
}
