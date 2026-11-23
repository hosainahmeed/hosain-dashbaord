import { baseApi, unwrap, type ApiResponse } from '@/app/base-api'
import type { Hero, HeroInput } from '@/features/profile/types'

export const profileApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getHero: build.query<Hero | null, void>({
      query: () => '/hero/get-hero-data',
      transformResponse: (response: ApiResponse<Hero | null>) => unwrap(response) ?? null,
      providesTags: ['Hero'],
    }),
    updateHero: build.mutation<Hero, HeroInput>({
      query: (body) => ({ url: '/hero', method: 'PUT', body }),
      transformResponse: (response: ApiResponse<Hero>) => unwrap(response),
      async onQueryStarted(_body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          dispatch(profileApi.util.upsertQueryData('getHero', undefined, data))
        } catch {
          /* the caller shows the error */
        }
      },
    }),
  }),
})

export const { useGetHeroQuery, useUpdateHeroMutation } = profileApi
