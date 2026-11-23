import { useEffect, useRef } from 'react'
import { useAppDispatch } from '@/app/store'
import { useToast } from '@/components/ui'
import {
  notificationsApi,
  useGetUnreadNotificationCountQuery,
  useLazyGetNotificationsQuery,
} from '@/features/notifications/api'

export function useNotificationAlerts() {
  const toast = useToast()
  const dispatch = useAppDispatch()
  const previous = useRef<number | undefined>(undefined)
  const [fetchLatest] = useLazyGetNotificationsQuery()
  const { data: count } = useGetUnreadNotificationCountQuery(undefined, {
    pollingInterval: 30_000,
    skipPollingIfUnfocused: true,
  })

  useEffect(() => {
    if (count === undefined) return
    const before = previous.current
    previous.current = count
    if (before === undefined || count <= before) return
    dispatch(notificationsApi.util.invalidateTags([{ type: 'Notification', id: 'LIST' }]))
    fetchLatest({ page: 1, limit: 1 })
      .unwrap()
      .then((list) => {
        const newest = list.items[0]
        if (newest && !newest.read) toast.info(newest.title)
      })
      .catch(() => {})
  }, [count, dispatch, fetchLatest, toast])
}
