import { applyOrder, baseApi, unwrap, type ApiResponse } from '@/app/base-api'
import type { Testimonial, TestimonialInput } from '@/features/testimonials/types'

const LIST = { type: 'Testimonial' as const, id: 'LIST' }

export const testimonialsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTestimonials: build.query<Testimonial[], void>({
      query: () => '/testimonials/admin/all',
      transformResponse: (response: ApiResponse<Testimonial[]>) => unwrap(response) ?? [],
      providesTags: [LIST],
    }),
    createTestimonial: build.mutation<Testimonial, TestimonialInput>({
      query: (body) => ({ url: '/testimonials', method: 'POST', body }),
      transformResponse: (response: ApiResponse<Testimonial>) => unwrap(response),
      invalidatesTags: [LIST, 'Overview'],
    }),
    updateTestimonial: build.mutation<Testimonial, { id: string; body: TestimonialInput }>({
      query: ({ id, body }) => ({ url: `/testimonials/${id}`, method: 'PATCH', body }),
      transformResponse: (response: ApiResponse<Testimonial>) => unwrap(response),
      async onQueryStarted({ id, body }, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          testimonialsApi.util.updateQueryData('getTestimonials', undefined, (draft) => {
            const item = draft.find((entry) => entry._id === id)
            if (item) Object.assign(item, body)
          }),
        )
        queryFulfilled.catch(patch.undo)
      },
      invalidatesTags: (_result, error) => (error ? [LIST] : []),
    }),
    deleteTestimonial: build.mutation<null, string>({
      query: (id) => ({ url: `/testimonials/${id}`, method: 'DELETE' }),
      transformResponse: () => null,
      invalidatesTags: [LIST, 'Overview'],
    }),
    reorderTestimonials: build.mutation<null, string[]>({
      query: (ids) => ({ url: '/testimonials/reorder', method: 'PATCH', body: { ids } }),
      transformResponse: () => null,
      async onQueryStarted(ids, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          testimonialsApi.util.updateQueryData('getTestimonials', undefined, (draft) => {
            applyOrder(draft, ids)
          }),
        )
        queryFulfilled.catch(patch.undo)
      },
    }),
  }),
})

export const {
  useGetTestimonialsQuery,
  useCreateTestimonialMutation,
  useUpdateTestimonialMutation,
  useDeleteTestimonialMutation,
  useReorderTestimonialsMutation,
} = testimonialsApi
