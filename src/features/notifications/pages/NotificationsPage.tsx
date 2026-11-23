import { BellOff, CheckCheck } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Button, Card, EmptyState, ErrorState, PageHeader, Pagination, SkeletonRows, Tabs, useToast } from '@/components/ui'
import {
  useGetNotificationsQuery,
  useGetUnreadNotificationCountQuery,
  useMarkAllNotificationsReadMutation,
} from '@/features/notifications/api'
import { NotificationItem } from '@/features/notifications/components/NotificationItem'
import { getErrorMessage } from '@/lib/errors'

type Filter = 'all' | 'unread'

const PAGE_SIZE = 20

export function NotificationsPage() {
  const toast = useToast()
  const [params, setParams] = useSearchParams()
  const filter: Filter = params.get('filter') === 'unread' ? 'unread' : 'all'
  const page = Math.max(1, Number(params.get('page')) || 1)
  const { data, error, isLoading, isFetching, refetch } = useGetNotificationsQuery({
    page,
    limit: PAGE_SIZE,
    unread: filter === 'unread',
  })
  const { data: unreadCount = 0 } = useGetUnreadNotificationCountQuery()
  const [markAll, { isLoading: marking }] = useMarkAllNotificationsReadMutation()

  const update = (next: { filter?: Filter; page?: number }) => {
    const search = new URLSearchParams()
    const nextFilter = next.filter ?? filter
    const nextPage = next.page ?? 1
    if (nextFilter === 'unread') search.set('filter', 'unread')
    if (nextPage > 1) search.set('page', String(nextPage))
    setParams(search, { replace: true })
  }

  const onMarkAll = async () => {
    try {
      await markAll().unwrap()
      toast.success('All caught up')
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t mark notifications as read.'))
    }
  }

  return (
    <>
      <PageHeader
        title="Notifications"
        description="Link opens, CV downloads, returning visitors and messages"
        actions={
          <Button icon={<CheckCheck className="size-4" />} loading={marking} disabled={unreadCount === 0} onClick={onMarkAll}>
            <span className="sr-only sm:not-sr-only">Mark all as read</span>
          </Button>
        }
      />
      <div className="flex flex-col gap-3">
        <Tabs
          ariaLabel="Filter notifications"
          value={filter}
          onChange={(value) => update({ filter: value })}
          tabs={[
            { value: 'all', label: 'All' },
            { value: 'unread', label: 'Unread', count: unreadCount },
          ]}
        />
        <Card className="p-2 sm:p-2" bodyClassName={isFetching && !isLoading ? 'opacity-70 transition-opacity' : 'transition-opacity'}>
          {isLoading ? (
            <SkeletonRows rows={6} className="px-3" />
          ) : error ? (
            <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
          ) : !data?.items.length ? (
            <EmptyState
              icon={<BellOff />}
              title={filter === 'unread' ? 'You’re all caught up' : 'No notifications yet'}
              description={
                filter === 'unread'
                  ? 'New activity shows up here as it happens.'
                  : 'You’ll hear about link opens, CV downloads, returning visitors and messages here.'
              }
            />
          ) : (
            <ul className="flex flex-col gap-0.5">
              {data.items.map((notification) => (
                <li key={notification._id}>
                  <NotificationItem notification={notification} />
                </li>
              ))}
            </ul>
          )}
        </Card>
        {data && <Pagination page={data.meta.page} totalPages={data.meta.totalPages} onChange={(next) => update({ page: next })} />}
      </div>
    </>
  )
}
