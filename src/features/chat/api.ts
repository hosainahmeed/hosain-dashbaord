import { baseApi, toPaged, unwrap, type ApiResponse } from '@/app/base-api'
import { conversationReadLocally, conversationRemoved, conversationUpserted } from '@/features/chat/cache'
import type {
  ChatMessage,
  Conversation,
  ConversationDetail,
  ConversationListArgs,
  ConversationPage,
  ConversationPatch,
} from '@/features/chat/types'

export const CONVERSATION_PAGE_SIZE = 20
export const MESSAGE_PAGE_SIZE = 50

export const CONVERSATION_LIST_TAG = { type: 'Conversation' as const, id: 'LIST' }
export const CONVERSATION_COUNT_TAG = { type: 'Conversation' as const, id: 'COUNT' }

type DetailResponse = Omit<ConversationDetail, 'hasEarlier'>

export const chatApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getConversations: build.infiniteQuery<ConversationPage, ConversationListArgs, number>({
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (last) => (last.meta.page < last.meta.totalPages ? last.meta.page + 1 : undefined),
      },
      query: ({ queryArg, pageParam }) => ({
        url: '/conversations',
        params: {
          page: pageParam,
          limit: CONVERSATION_PAGE_SIZE,
          status: queryArg.status,
          ...(queryArg.unread ? { unread: true } : {}),
          ...(queryArg.q ? { q: queryArg.q } : {}),
        },
      }),
      transformResponse: (response: ApiResponse<Conversation[]>) => toPaged(response, CONVERSATION_PAGE_SIZE),
      providesTags: [CONVERSATION_LIST_TAG],
    }),
    getChatUnreadCount: build.query<number, void>({
      query: () => '/conversations/unread-count',
      transformResponse: (response: ApiResponse<{ count: number }>) => unwrap(response)?.count ?? 0,
      providesTags: [CONVERSATION_COUNT_TAG],
    }),
    getConversation: build.query<ConversationDetail, string>({
      query: (id) => `/conversations/${id}`,
      transformResponse: (response: ApiResponse<DetailResponse>) => {
        const detail = unwrap(response)
        const messages = detail.messages ?? []
        return { ...detail, messages, hasEarlier: messages.length >= MESSAGE_PAGE_SIZE }
      },
      providesTags: (_result, _error, id) => [
        { type: 'Conversation', id },
        { type: 'ChatMessage', id },
      ],
    }),
    loadEarlierMessages: build.mutation<ChatMessage[], { id: string; before: string }>({
      query: ({ id, before }) => ({
        url: `/conversations/${id}/messages`,
        params: { before, limit: MESSAGE_PAGE_SIZE },
      }),
      transformResponse: (response: ApiResponse<ChatMessage[]>) => unwrap(response) ?? [],
      async onQueryStarted({ id }, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          dispatch(
            chatApi.util.updateQueryData('getConversation', id, (draft) => {
              const known = new Set(draft.messages.map((message) => message._id))
              draft.messages.unshift(...data.filter((message) => !known.has(message._id)))
              draft.hasEarlier = data.length >= MESSAGE_PAGE_SIZE
            }),
          )
        } catch {
          /* the caller shows the error */
        }
      },
    }),
    updateConversation: build.mutation<Conversation, { id: string; body: ConversationPatch }>({
      query: ({ id, body }) => ({ url: `/conversations/${id}`, method: 'PATCH', body }),
      transformResponse: (response: ApiResponse<Conversation>) => unwrap(response),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          dispatch(conversationUpserted(data))
        } catch {
          /* the caller shows the error */
        }
      },
    }),
    markConversationRead: build.mutation<null, string>({
      query: (id) => ({ url: `/conversations/${id}/read`, method: 'POST' }),
      transformResponse: () => null,
      onQueryStarted(id, { dispatch }) {
        dispatch(conversationReadLocally(id))
      },
    }),
    deleteConversation: build.mutation<null, string>({
      query: (id) => ({ url: `/conversations/${id}`, method: 'DELETE' }),
      transformResponse: () => null,
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled
          dispatch(conversationRemoved(id))
        } catch {
          /* the caller shows the error */
        }
      },
    }),
  }),
})

export const {
  useGetConversationsInfiniteQuery,
  useGetChatUnreadCountQuery,
  useGetConversationQuery,
  useLoadEarlierMessagesMutation,
  useUpdateConversationMutation,
  useMarkConversationReadMutation,
  useDeleteConversationMutation,
} = chatApi
