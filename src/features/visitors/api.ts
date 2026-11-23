import { baseApi, toPaged, unwrap, type ApiResponse } from '@/app/base-api'
import type {
  LiveVisitor,
  Visitor,
  VisitorDetail,
  VisitorFlag,
  VisitorInput,
  VisitorList,
  VisitorListParams,
} from '@/features/visitors/types'

const LIST = { type: 'Visitor' as const, id: 'LIST' }

const toQuery = ({ page, limit, ...filters }: VisitorListParams) => ({
  page,
  limit,
  ...Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== undefined && value !== '' && value !== false),
  ),
})

export const visitorsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getVisitors: build.query<VisitorList, VisitorListParams>({
      query: (params) => ({ url: '/visitors', params: toQuery(params) }),
      transformResponse: (response: ApiResponse<Visitor[]>, _meta, arg) => toPaged(response, arg.limit),
      providesTags: (result) => [
        LIST,
        ...(result?.items ?? []).map((visitor) => ({ type: 'Visitor' as const, id: visitor._id })),
      ],
    }),
    getVisitorCount: build.query<number, VisitorFlag>({
      query: (flag) => ({ url: '/visitors', params: { page: 1, limit: 1, [flag]: true } }),
      transformResponse: (response: ApiResponse<Visitor[]>) => response.meta?.total ?? response.data?.length ?? 0,
      providesTags: [LIST],
      keepUnusedDataFor: 300,
    }),
    getLiveVisitors: build.query<LiveVisitor[], void>({
      query: () => '/visitors/live',
      transformResponse: (response: ApiResponse<LiveVisitor[]>) => unwrap(response) ?? [],
    }),
    getVisitor: build.query<VisitorDetail, string>({
      query: (id) => `/visitors/${id}`,
      transformResponse: (response: ApiResponse<VisitorDetail>) => unwrap(response),
      providesTags: (_result, _error, id) => [{ type: 'Visitor', id }],
    }),
    updateVisitor: build.mutation<Visitor, { id: string; body: VisitorInput }>({
      query: ({ id, body }) => ({ url: `/visitors/${id}`, method: 'PATCH', body }),
      transformResponse: (response: ApiResponse<Visitor>) => unwrap(response),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Visitor', id }, LIST],
    }),
    deleteVisitor: build.mutation<null, string>({
      query: (id) => ({ url: `/visitors/${id}`, method: 'DELETE' }),
      transformResponse: () => null,
      invalidatesTags: [LIST, 'Overview'],
    }),
  }),
})

export const {
  useGetVisitorsQuery,
  useGetVisitorCountQuery,
  useGetLiveVisitorsQuery,
  useGetVisitorQuery,
  useUpdateVisitorMutation,
  useDeleteVisitorMutation,
} = visitorsApi
