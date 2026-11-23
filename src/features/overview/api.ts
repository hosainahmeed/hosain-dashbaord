import { baseApi, unwrap, type ApiResponse } from '@/app/base-api'
import type { Overview, RangeDays } from '@/features/overview/types'

export const overviewApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getOverview: build.query<Overview, RangeDays>({
      query: (days) => ({ url: '/stats/overview', params: { days } }),
      transformResponse: (response: ApiResponse<Overview>) => unwrap(response),
      providesTags: ['Overview'],
      keepUnusedDataFor: 120,
    }),
  }),
})

export const { useGetOverviewQuery } = overviewApi
