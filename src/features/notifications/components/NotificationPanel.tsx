import { BellOff, CheckCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button, EmptyState, ErrorState, SkeletonRows, useToast } from '@/components/ui'
import { useGetNotificationsQuery, useMarkAllNotificationsReadMutation } from '@/features/notifications/api'
import { NotificationItem } from '@/features/notifications/components/NotificationItem'
import { getErrorMessage } from '@/lib/errors'

type NotificationPanelProps = { unreadCount: number; onNavigate: () => void }

export function NotificationPanel({ unreadCount, onNavigate }: NotificationPanelProps) {
  const toast = useToast()
  const { data, error, isLoading, isFetching, refetch } = useGetNotificationsQuery({ page: 1, limit: 10 })
  const [markAll, { isLoading: marking }] = useMarkAllNotificationsReadMutation()

  const onMarkAll = async () => {
    try {
      await markAll().unwrap()
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t mark notifications as read.'))
    }
  }

  return (
    <div className="flex max-h-[min(560px,calc(100dvh-96px))] flex-col">
      <header className="flex items-center justify-between gap-2 px-4 pt-3 pb-2">
        <h2 className="text-[16px] font-semibold text-text">Notifications</h2>
        <Button
          variant="ghost"
          icon={<CheckCheck className="size-4" />}
          loading={marking}
          disabled={unreadCount === 0}
          onClick={onMarkAll}
          className="-mr-2 px-3 text-[13px]"
        >
          Mark all as read
        </Button>
      </header>
      <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto overscroll-contain px-1.5">
        {isLoading ? (
          <SkeletonRows rows={4} className="px-3" />
        ) : error ? (
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} className="py-8" />
        ) : !data?.items.length ? (
          <EmptyState icon={<BellOff />} title="No notifications yet" description="You’ll hear about link opens, CV downloads and messages here." className="py-10" />
        ) : (
          <ul className="flex flex-col">
            {data.items.map((notification) => (
              <li key={notification._id}>
                <NotificationItem notification={notification} onOpen={onNavigate} />
              </li>
            ))}
          </ul>
        )}
      </div>
      <footer className="border-t border-divider p-2">
        <Link
          to="/notifications"
          onClick={onNavigate}
          className="flex min-h-11 items-center justify-center rounded-full text-[14px] font-semibold text-accent hover:bg-fill hover:text-accent-hover"
        >
          View all
        </Link>
      </footer>
    </div>
  )
}
