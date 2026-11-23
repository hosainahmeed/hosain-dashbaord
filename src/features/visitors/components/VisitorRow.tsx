import { Link } from 'react-router-dom'
import { CountryCode } from '@/features/visitors/components/CountryCode'
import { OnlineDot, VisitorBadges } from '@/features/visitors/components/VisitorBadges'
import { DEVICE_ICON, deviceLabel, sourceLabel, visitorName } from '@/features/visitors/display'
import type { Visitor } from '@/features/visitors/types'
import { formatDuration, formatNumber, formatRelative } from '@/lib/format'

export const VISITOR_GRID =
  'xl:grid xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)_64px_80px_112px] xl:items-center xl:gap-4'

export function VisitorRow({ visitor }: { visitor: Visitor }) {
  const DeviceIcon = DEVICE_ICON[visitor.device.deviceType] ?? DEVICE_ICON.unknown
  const place = [visitor.geo.city, visitor.network.org].filter(Boolean).join(' · ')

  return (
    <Link
      to={`/visitors/${visitor._id}`}
      className={`flex flex-col gap-2 rounded-[20px] bg-surface p-4 transition-colors duration-150 hover:bg-surface-hover xl:rounded-[14px] xl:bg-transparent xl:px-3 xl:py-3 xl:hover:bg-fill ${VISITOR_GRID}`}
    >
      <div className="flex min-w-0 flex-col gap-1.5">
        <span className="flex min-w-0 items-center gap-2">
          <OnlineDot online={visitor.online} />
          <span className="truncate text-[15px] font-semibold text-text">{visitorName(visitor)}</span>
          <time dateTime={visitor.lastSeenAt} className="ml-auto shrink-0 text-[12px] text-text-3 xl:hidden">
            {formatRelative(visitor.lastSeenAt)}
          </time>
        </span>
        <span className="flex min-w-0 items-center gap-1.5 text-[13px] text-text-3">
          <CountryCode code={visitor.geo.countryCode} name={visitor.geo.country} />
          <span className="truncate">{place || 'Unknown location'}</span>
        </span>
        <VisitorBadges visitor={visitor} />
      </div>
      <span className="flex min-w-0 items-center gap-2 text-[13px] text-text-2">
        <DeviceIcon className="size-4 shrink-0 text-text-3" aria-hidden="true" />
        <span className="truncate">{deviceLabel(visitor.device)}</span>
      </span>
      <span className="truncate text-[13px] text-text-2">
        <span className="text-text-3 xl:hidden">From </span>
        {sourceLabel(visitor.firstReferrer, visitor.firstUtm)}
      </span>
      <span className="flex gap-4 text-[13px] text-text-2 tabular-nums xl:contents">
        <span className="xl:text-right">
          {formatNumber(visitor.pageViews)}
          <span className="text-text-3 xl:sr-only"> {visitor.pageViews === 1 ? 'page' : 'pages'}</span>
        </span>
        <span className="xl:text-right">
          {formatDuration(visitor.totalDurationMs)}
          <span className="text-text-3 xl:sr-only"> on site</span>
        </span>
      </span>
      <time dateTime={visitor.lastSeenAt} className="hidden text-right text-[13px] text-text-3 xl:block">
        {formatRelative(visitor.lastSeenAt)}
      </time>
    </Link>
  )
}
