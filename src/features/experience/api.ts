import { applyOrder, baseApi, unwrap, type ApiResponse } from '@/app/base-api'
import type { Experience, ExperienceInput } from '@/features/experience/types'

const LIST = { type: 'Experience' as const, id: 'LIST' }

export const experienceApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getExperience: build.query<Experience[], void>({
      query: () => '/experience/admin/all',
      transformResponse: (response: ApiResponse<Experience[]>) => unwrap(response) ?? [],
      providesTags: [LIST],
    }),
    createExperience: build.mutation<Experience, ExperienceInput>({
      query: (body) => ({ url: '/experience', method: 'POST', body }),
      transformResponse: (response: ApiResponse<Experience>) => unwrap(response),
      invalidatesTags: [LIST, 'Overview'],
    }),
    updateExperience: build.mutation<Experience, { id: string; body: ExperienceInput }>({
      query: ({ id, body }) => ({ url: `/experience/${id}`, method: 'PATCH', body }),
      transformResponse: (response: ApiResponse<Experience>) => unwrap(response),
      async onQueryStarted({ id, body }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          experienceApi.util.updateQueryData('getExperience', undefined, (draft) => {
            const item = draft.find((entry) => entry._id === id)
            if (item) Object.assign(item, body)
          }),
        )
        queryFulfilled.catch(patch.undo)
      },
      invalidatesTags: (_result, error) => (error ? [LIST] : []),
    }),
    deleteExperience: build.mutation<null, string>({
      query: (id) => ({ url: `/experience/${id}`, method: 'DELETE' }),
      transformResponse: () => null,
      invalidatesTags: [LIST, 'Overview'],
    }),
    reorderExperience: build.mutation<null, string[]>({
      query: (ids) => ({ url: '/experience/reorder', method: 'PATCH', body: { ids } }),
      transformResponse: () => null,
      async onQueryStarted(ids, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          experienceApi.util.updateQueryData('getExperience', undefined, (draft) => {
            applyOrder(draft, ids)
          }),
        )
        queryFulfilled.catch(patch.undo)
      },
    }),
  }),
})

export const {
  useGetExperienceQuery,
  useCreateExperienceMutation,
  useUpdateExperienceMutation,
  useDeleteExperienceMutation,
  useReorderExperienceMutation,
} = experienceApi
