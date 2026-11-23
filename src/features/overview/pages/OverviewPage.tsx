import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, ErrorState, LinkButton, PageHeader, SegmentedControl } from '@/components/ui'
import { useGetOverviewQuery } from '@/features/overview/api'
import { ContentCounts } from '@/features/overview/components/ContentCounts'
import { OverviewSkeleton } from '@/features/overview/components/OverviewSkeleton'
import { RankedList } from '@/features/overview/components/RankedList'
import { RecentMessages } from '@/features/overview/components/RecentMessages'
import { StatCard } from '@/features/overview/components/StatCard'
import { TrafficChart } from '@/features/overview/components/TrafficChart'
import type { RangeDays } from '@/features/overview/types'
import { useGetProjectsQuery } from '@/features/projects/api'
import { CountryCode } from '@/features/visitors/components/CountryCode'
import { formatDate } from '@/lib/format'
import { SITE_URL } from '@/lib/env'

const RANGES = [
  { value: '7', label: '7 days' },
  { value: '30', label: '30 days' },
  { value: '90', label: '90 days' },
] as const

export function OverviewPage() {
  const [days, setDays] = useState<RangeDays>(30)
  const { data, error, isLoading, isFetching, refetch } = useGetOverviewQuery(days, {
    refetchOnMountOrArgChange: 60,
  })
  const { data: projects } = useGetProjectsQuery()
  const projectIdBySlug = new Map((projects ?? []).map((project) => [project.slug, project._id]))

  return (
    <>
      <PageHeader
        title="Overview"
        description={data ? `${formatDate(data.range.from)} – ${formatDate(data.range.to)}` : 'Your portfolio at a glance'}
        actions={
          <LinkButton to={SITE_URL} external variant="ghost" icon={<ArrowUpRight className="size-4" />} className="hidden sm:inline-flex">
            View site
          </LinkButton>
        }
      />
      <div className="mb-5 flex">
        <SegmentedControl
          ariaLabel="Date range"
          options={RANGES}
          value={String(days) as (typeof RANGES)[number]['value']}
          onChange={(value) => setDays(Number(value) as RangeDays)}
        />
      </div>

      {isLoading ? (
        <OverviewSkeleton />
      ) : error || !data ? (
        <Card>
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        </Card>
      ) : (
        <div className={isFetching ? 'flex flex-col gap-4 opacity-70 transition-opacity' : 'flex flex-col gap-4 transition-opacity'}>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard label="Live now" value={data.liveVisitors} to="/visitors?online=true" live hint="View visitors" />
            <StatCard label="Page views" value={data.totals.pageViews} />
            <StatCard label="Unique visitors" value={data.totals.uniqueVisitors} />
            <StatCard label="Identified visitors" value={data.identifiedVisitors} to="/visitors?identified=true" />
            <StatCard label="Project views" value={data.totals.projectViews} />
            <StatCard label="CV downloads" value={data.totals.cvDownloads} />
            <StatCard label="Contact clicks" value={data.totals.contactClicks} />
            <StatCard label="Unread messages" value={data.counts.unreadMessages} hint={`${data.counts.totalMessages} total`} />
          </div>

          <Card title="Traffic" description={`Daily page views and unique visitors, last ${data.range.days} days`}>
            <TrafficChart data={data.daily} />
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card title="Top projects" description="Most viewed case studies">
              <RankedList
                unit="views"
                empty="No project views in this range."
                items={data.topProjects.map((project) => {
                  const id = projectIdBySlug.get(project.slug)
                  return {
                    key: project.slug,
                    value: project.views,
                    label: (
                      <Link to={id ? `/projects/${id}` : '/projects'} className="hover:text-accent">
                        {project.title}
                      </Link>
                    ),
                  }
                })}
              />
            </Card>
            <Card title="Top referrers" description="Where visitors come from">
              <RankedList
                unit="visits"
                empty="No referrers yet. Direct visits aren’t listed."
                items={data.topReferrers.map((item) => ({ key: item.referrer, label: item.referrer, value: item.count }))}
              />
            </Card>
            <Card title="Top countries" description="By unique visitors">
              <RankedList
                unit="visitors"
                empty="No location data in this range yet."
                items={data.topCountries.map((item) => ({
                  key: item.countryCode,
                  value: item.count,
                  label: (
                    <Link to={`/visitors?country=${item.countryCode}`} className="inline-flex max-w-full items-center gap-2 hover:text-accent">
                      <span className="truncate">{item.country}</span>
                      <CountryCode code={item.countryCode} />
                    </Link>
                  ),
                }))}
              />
            </Card>
            <Card title="Top organizations" description="Networks your visitors browse from">
              <RankedList
                unit="visitors"
                empty="No network data in this range yet."
                items={data.topOrganizations.map((item) => ({
                  key: item.org,
                  value: item.count,
                  label: (
                    <Link to={`/visitors?q=${encodeURIComponent(item.org)}`} className="hover:text-accent">
                      {item.org}
                    </Link>
                  ),
                }))}
              />
            </Card>
            <Card
              title="Recent messages"
              actions={
                <Link to="/messages" className="text-[13px] font-semibold text-accent hover:text-accent-hover">
                  Open inbox
                </Link>
              }
            >
              <RecentMessages messages={data.recentMessages} />
            </Card>
            <Card title="Content">
              <ContentCounts counts={data.counts} />
            </Card>
          </div>
        </div>
      )}
    </>
  )
}
