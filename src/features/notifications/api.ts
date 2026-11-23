import { baseApi, toPaged, unwrap, type ApiResponse } from '@/app/base-api'
import type { Notification, NotificationList, NotificationListParams } from '@/features/notifications/types'

const LIST = { type: 'Notification' as const, id: 'LIST' }
const COUNT = { type: 'Notification' as const, id: 'COUNT' }

export const notificationsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getNotifications: build.query<NotificationList, NotificationListParams>({
      query: ({ page, limit, unread }) => ({
        url: '/notifications',
        params: { page, limit, ...(unread ? { unread: true } : {}) },
      }),
      transformResponse: (response: ApiResponse<Notification[]>, _meta, arg) => toPaged(response, arg.limit),
      providesTags: [LIST],
    }),
    getUnreadNotificationCount: build.query<number, void>({
      query: () => '/notifications/unread-count',
      transformResponse: (response: ApiResponse<{ count: number }>) => unwrap(response)?.count ?? 0,
      providesTags: [COUNT],
    }),
    markNotificationRead: build.mutation<Notification, { id: string; read: boolean }>({
      query: ({ id, read }) => ({ url: `/notifications/${id}`, method: 'PATCH', body: { read } }),
      transformResponse: (response: ApiResponse<Notification>) => unwrap(response),
      invalidatesTags: [LIST, COUNT],
    }),
    markAllNotificationsRead: build.mutation<null, void>({
      query: () => ({ url: '/notifications/read-all', method: 'POST' }),
      transformResponse: () => null,
      invalidatesTags: [LIST, COUNT],
    }),
  }),
})

export const {
  useGetNotificationsQuery,
  useLazyGetNotificationsQuery,
  useGetUnreadNotificationCountQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
} = notificationsApi
