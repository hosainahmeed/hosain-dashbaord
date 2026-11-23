import { History } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Card, EmptyState, ErrorState, PageHeader, Skeleton } from '@/components/ui'
import { VisitorChats } from '@/features/chat/components/VisitorChats'
import { useGetVisitorQuery } from '@/features/visitors/api'
import { SessionItem } from '@/features/visitors/components/SessionItem'
import { VisitorDangerZone } from '@/features/visitors/components/VisitorDangerZone'
import { VisitorFacts } from '@/features/visitors/components/VisitorFacts'
import { VisitorProfileCard } from '@/features/visitors/components/VisitorProfileCard'
import { visitorName } from '@/features/visitors/display'
import { useProjectLookup } from '@/features/visitors/use-project-lookup'
import { formatDate } from '@/lib/format'

const BACK = { to: '/visitors', label: 'Back to visitors' }

function DetailSkeleton() {
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,400px)_minmax(0,1fr)]" role="status" aria-label="Loading visitor">
      <div className="flex flex-col gap-4">
        {[5, 8].map((rows, index) => (
          <div key={index} className="flex flex-col gap-3 rounded-[20px] bg-surface p-6">
            <Skeleton className="h-5 w-40" />
            {Array.from({ length: rows }, (_, row) => (
              <Skeleton key={row} className="h-4 w-full" />
            ))}
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3 rounded-[20px] bg-surface p-6">
        <Skeleton className="mb-2 h-5 w-32" />
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-16 w-full rounded-[16px]" />
        ))}
      </div>
    </div>
  )
}

export function VisitorDetailPage() {
  const { id = '' } = useParams()
  const { data, error, isLoading, isFetching, refetch } = useGetVisitorQuery(id)
  const lookupProject = useProjectLookup()
  const name = data ? visitorName(data.visitor) : 'Visitor'

  return (
    <>
      <PageHeader
        title={name}
        description={data ? `First seen ${formatDate(data.visitor.firstSeenAt)}` : undefined}
        backTo={BACK}
      />
      {isLoading ? (
        <DetailSkeleton />
      ) : error || !data ? (
        <Card>
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
            <div className="flex flex-col gap-4">
              <VisitorProfileCard key={data.visitor._id} detail={data} />
              <VisitorChats visitorId={data.visitor._id} />
              <VisitorFacts visitor={data.visitor} lookupProject={lookupProject} />
            </div>
            <Card
              title="Sessions"
              description={data.sessions.length >= 25 ? 'Newest first. Showing the latest 25.' : 'Newest first.'}
            >
              {data.sessions.length ? (
                <ul className="flex flex-col gap-2">
                  {data.sessions.map((session, index) => (
                    <li key={session._id}>
                      <SessionItem session={session} defaultOpen={index === 0} lookupProject={lookupProject} />
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState icon={<History />} title="No sessions" description="Sessions older than 180 days are removed." />
              )}
            </Card>
          </div>
          <VisitorDangerZone id={data.visitor._id} name={name} />
        </div>
      )}
    </>
  )
}
