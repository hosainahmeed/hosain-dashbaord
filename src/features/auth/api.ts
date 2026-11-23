import { baseApi, unwrap, type ApiResponse } from '@/app/base-api'
import type { Admin, ChangePasswordRequest, LoginRequest, LoginResponse } from '@/features/auth/types'

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      transformResponse: (response: ApiResponse<LoginResponse>) => unwrap(response),
    }),
    getMe: build.query<Admin, void>({
      query: () => '/auth/me',
      transformResponse: (response: ApiResponse<Admin>) => unwrap(response),
      providesTags: ['Me'],
    }),
    changePassword: build.mutation<null, ChangePasswordRequest>({
      query: (body) => ({ url: '/auth/change-password', method: 'PATCH', body }),
      transformResponse: (response: ApiResponse<null>) => unwrap(response),
    }),
  }),
})

export const { useLoginMutation, useGetMeQuery, useChangePasswordMutation } = authApi
