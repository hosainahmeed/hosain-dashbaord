import { baseApi, unwrap, type ApiResponse } from '@/app/base-api'
import type { TrackedLink, TrackedLinkInput } from '@/features/links/types'

const LIST = { type: 'TrackedLink' as const, id: 'LIST' }

export const linksApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTrackedLinks: build.query<TrackedLink[], void>({
      query: () => '/tracked-links',
      transformResponse: (response: ApiResponse<TrackedLink[]>) => unwrap(response) ?? [],
      providesTags: [LIST],
    }),
    createTrackedLink: build.mutation<TrackedLink, TrackedLinkInput>({
      query: (body) => ({ url: '/tracked-links', method: 'POST', body }),
      transformResponse: (response: ApiResponse<TrackedLink>) => unwrap(response),
      invalidatesTags: [LIST],
    }),
    updateTrackedLink: build.mutation<TrackedLink, { id: string; body: TrackedLinkInput }>({
      query: ({ id, body }) => ({ url: `/tracked-links/${id}`, method: 'PATCH', body }),
      transformResponse: (response: ApiResponse<TrackedLink>) => unwrap(response),
      async onQueryStarted({ id, body }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          linksApi.util.updateQueryData('getTrackedLinks', undefined, (draft) => {
            const item = draft.find((entry) => entry._id === id)
            if (item) Object.assign(item, body)
          }),
        )
        queryFulfilled.catch(patch.undo)
      },
      invalidatesTags: [LIST],
    }),
    deleteTrackedLink: build.mutation<null, string>({
      query: (id) => ({ url: `/tracked-links/${id}`, method: 'DELETE' }),
      transformResponse: () => null,
      invalidatesTags: [LIST],
    }),
  }),
})

export const {
  useGetTrackedLinksQuery,
  useCreateTrackedLinkMutation,
  useUpdateTrackedLinkMutation,
  useDeleteTrackedLinkMutation,
} = linksApi
