import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { readToken } from '@/lib/token'

type AuthState = { token: string | null }

const initialState: AuthState = { token: readToken() }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    tokenReceived(state, action: PayloadAction<string>) {
      state.token = action.payload
    },
    tokenCleared(state) {
      state.token = null
    },
  },
  selectors: {
    selectToken: (state) => state.token,
  },
})

export const { tokenReceived, tokenCleared } = authSlice.actions
export const { selectToken } = authSlice.selectors
export const authReducer = authSlice.reducer
export const authReducerPath = authSlice.reducerPath
