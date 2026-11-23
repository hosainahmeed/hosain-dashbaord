import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react'
import { tokenCleared } from '@/features/auth/slice'
import { API_BASE_URL } from '@/lib/env'
import { removeToken } from '@/lib/token'

export type ApiMeta = { page: number; limit: number; total: number; totalPages: number }

export type ApiResponse<T> = {
  success: boolean
  message: string
  data: T
  meta?: ApiMeta
}

export const unwrap = <T>(response: ApiResponse<T>): T => response.data

export type Paged<T> = { items: T[]; meta: ApiMeta }

export const toPaged = <T>(response: ApiResponse<T[]>, limit: number): Paged<T> => ({
  items: response.data ?? [],
  meta: response.meta ?? { page: 1, limit, total: response.data?.length ?? 0, totalPages: 1 },
})

export function applyOrder<T extends { _id: string; order: number }>(items: T[], ids: string[]): void {
  const rank = new Map(ids.map((id, index) => [id, index]))
  items.sort((a, b) => (rank.get(a._id) ?? Infinity) - (rank.get(b._id) ?? Infinity))
  items.forEach((item, index) => {
    item.order = index
  })
}

type TokenState = { auth: { token: string | null } }

const SESSION_SAFE_401 = ['/auth/login', '/auth/change-password']

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  timeout: 30_000,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as TokenState).auth.token
    if (token) headers.set('Authorization', `Bearer ${token}`)
    return headers
  },
})

const baseQuery: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  const result = await rawBaseQuery(args, api, extraOptions)
  const url = typeof args === 'string' ? args : args.url
  if (result.error?.status === 401 && !SESSION_SAFE_401.some((path) => url.startsWith(path))) {
    removeToken()
    api.dispatch(tokenCleared())
    api.dispatch(baseApi.util.resetApiState())
  }
  return result
}

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: [
    'Me',
    'Hero',
    'Project',
    'Experience',
    'Testimonial',
    'Skill',
    'Message',
    'Settings',
    'Overview',
    'Visitor',
    'TrackedLink',
    'Notification',
    'Conversation',
    'ChatMessage',
  ],
  refetchOnReconnect: true,
  endpoints: () => ({}),
})
