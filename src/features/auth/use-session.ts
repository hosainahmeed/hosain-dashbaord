import { useCallback } from 'react'
import { baseApi } from '@/app/base-api'
import { useAppDispatch } from '@/app/store'
import { authApi } from '@/features/auth/api'
import { tokenCleared, tokenReceived } from '@/features/auth/slice'
import type { LoginResponse } from '@/features/auth/types'
import { removeToken, writeToken } from '@/lib/token'

export function useSession() {
  const dispatch = useAppDispatch()

  const signIn = useCallback(
    ({ accessToken, admin }: LoginResponse) => {
      writeToken(accessToken)
      dispatch(tokenReceived(accessToken))
      dispatch(authApi.util.upsertQueryData('getMe', undefined, admin))
    },
    [dispatch],
  )

  const signOut = useCallback(() => {
    removeToken()
    dispatch(tokenCleared())
    dispatch(baseApi.util.resetApiState())
  }, [dispatch])

  return { signIn, signOut }
}
