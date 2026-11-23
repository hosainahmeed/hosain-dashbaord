import { baseApi, unwrap, type ApiResponse } from '@/app/base-api'
import type { Message, MessageList, MessageListParams, MessageStatus } from '@/features/messages/types'

const toList = (response: ApiResponse<Message[]>, limit: number): MessageList => ({
  items: response.data ?? [],
  meta: response.meta ?? {
    page: 1,
    limit,
    total: response.data?.length ?? 0,
    totalPages: 1,
  },
})

export const messagesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMessages: build.query<MessageList, MessageListParams>({
      query: ({ page, limit, status, q }) => ({
        url: '/messages',
        params: { page, limit, ...(status ? { status } : {}), ...(q ? { q } : {}) },
      }),
      transformResponse: (response: ApiResponse<Message[]>, _meta, arg) => toList(response, arg.limit),
      providesTags: (result) => [
        { type: 'Message', id: 'LIST' },
        ...(result?.items ?? []).map((message) => ({ type: 'Message' as const, id: message._id })),
      ],
    }),
    getUnreadCount: build.query<number, void>({
      query: () => ({ url: '/messages', params: { status: 'unread', page: 1, limit: 1 } }),
      transformResponse: (response: ApiResponse<Message[]>) => response.meta?.total ?? response.data?.length ?? 0,
      providesTags: [{ type: 'Message', id: 'LIST' }],
    }),
    getMessage: build.query<Message, string>({
      query: (id) => `/messages/${id}`,
      transformResponse: (response: ApiResponse<Message>) => unwrap(response),
      providesTags: (_result, _error, id) => [{ type: 'Message', id }],
    }),
    updateMessageStatus: build.mutation<Message, { id: string; status: MessageStatus }>({
      query: ({ id, status }) => ({ url: `/messages/${id}`, method: 'PATCH', body: { status } }),
      transformResponse: (response: ApiResponse<Message>) => unwrap(response),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Message', id },
        { type: 'Message', id: 'LIST' },
        'Overview',
      ],
    }),
    deleteMessage: build.mutation<null, string>({
      query: (id) => ({ url: `/messages/${id}`, method: 'DELETE' }),
      transformResponse: () => null,
      invalidatesTags: [{ type: 'Message', id: 'LIST' }, 'Overview'],
    }),
  }),
})

export const {
  useGetMessagesQuery,
  useGetUnreadCountQuery,
  useGetMessageQuery,
  useUpdateMessageStatusMutation,
  useDeleteMessageMutation,
} = messagesApi
