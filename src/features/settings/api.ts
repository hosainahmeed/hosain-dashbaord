import { baseApi, unwrap, type ApiResponse } from '@/app/base-api'
import type { Settings, SettingsInput } from '@/features/settings/types'

export const settingsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getSettings: build.query<Settings | null, void>({
      query: () => '/settings',
      transformResponse: (response: ApiResponse<Settings | null>) => unwrap(response) ?? null,
      providesTags: ['Settings'],
    }),
    updateSettings: build.mutation<Settings, SettingsInput>({
      query: (body) => ({ url: '/settings', method: 'PUT', body }),
      transformResponse: (response: ApiResponse<Settings>) => unwrap(response),
      async onQueryStarted(_body, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled
          dispatch(settingsApi.util.upsertQueryData('getSettings', undefined, data))
        } catch {
          /* the caller shows the error */
        }
      },
    }),
  }),
})

export const { useGetSettingsQuery, useUpdateSettingsMutation } = settingsApi
