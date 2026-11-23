import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui'
import { CountryCode } from '@/features/visitors/components/CountryCode'
import { deviceLabel, sourceLabel, utmLabel, versioned } from '@/features/visitors/display'
import type { Visitor } from '@/features/visitors/types'
import type { ProjectLookup } from '@/features/visitors/use-project-lookup'
import { formatDateTime, formatDuration, formatNumber } from '@/lib/format'

type VisitorFactsProps = { visitor: Visitor; lookupProject: ProjectLookup }

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <dt className="text-text-3">{label}</dt>
      <dd className="min-w-0 text-text [overflow-wrap:anywhere]">{children || <span className="text-text-3">Unknown</span>}</dd>
    </>
  )
}

export function VisitorFacts({ visitor, lookupProject }: VisitorFactsProps) {
  const { geo, network, device } = visitor
  const place = [geo.city, geo.region, geo.country].filter(Boolean).join(', ')
  const system = [versioned(device.os, device.osVersion), versioned(device.browser, device.browserVersion)]
    .filter(Boolean)
    .join(' · ')
  const utm = utmLabel(visitor.firstUtm)

  return (
    <Card title="Details">
      <dl className="grid grid-cols-[minmax(96px,auto)_minmax(0,1fr)] gap-x-4 gap-y-2.5 text-[14px]">
        <Fact label="Location">
          {place && (
            <span className="inline-flex flex-wrap items-center gap-1.5">
              <CountryCode code={geo.countryCode} />
              {place}
            </span>
          )}
        </Fact>
        <Fact label="Timezone">{geo.timezone || visitor.timezone}</Fact>
        <Fact label="Network">
          {network.org && (
            <>
              {network.org}
              {network.asn !== null && <span className="text-text-3"> · AS{network.asn}</span>}
            </>
          )}
        </Fact>
        <Fact label="Device">{deviceLabel(device)}</Fact>
        <Fact label="System">{system}</Fact>
        <Fact label="Screen">{device.screen}</Fact>
        <Fact label="Language">{visitor.language}</Fact>
        <Fact label="First seen">{formatDateTime(visitor.firstSeenAt)}</Fact>
        <Fact label="Last seen">{formatDateTime(visitor.lastSeenAt)}</Fact>
        <Fact label="First source">
          {sourceLabel(visitor.firstReferrer, null)}
          {utm && <span className="block text-[13px] text-text-3">{utm}</span>}
        </Fact>
        <Fact label="Sessions">{formatNumber(visitor.sessionsCount)}</Fact>
        <Fact label="Page views">{formatNumber(visitor.pageViews)}</Fact>
        <Fact label="Total time">{formatDuration(visitor.totalDurationMs)}</Fact>
        <Fact label="Projects">
          {visitor.projectsViewed.length > 0 && (
            <ul className="flex flex-col">
              {visitor.projectsViewed.map((slug) => {
                const project = lookupProject(slug)
                return (
                  <li key={slug}>
                    <Link to={project.to} className="inline-flex min-h-8 items-center font-medium text-accent hover:text-accent-hover">
                      {project.title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </Fact>
      </dl>
    </Card>
  )
}
