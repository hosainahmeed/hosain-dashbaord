import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'

export type ApiFieldError = { path: string; message: string }

type ApiErrorBody = { success?: false; message?: string; errors?: ApiFieldError[] }

type AnyError = unknown

function isFetchError(error: AnyError): error is FetchBaseQueryError {
  return typeof error === 'object' && error !== null && 'status' in error
}

function bodyOf(error: FetchBaseQueryError): ApiErrorBody | null {
  const data = 'data' in error ? error.data : null
  return typeof data === 'object' && data !== null ? (data as ApiErrorBody) : null
}

export function errorStatus(error: AnyError): number | string | null {
  return isFetchError(error) ? error.status : null
}

const STATUS_MESSAGES: Record<number, string> = {
  401: 'Your session has ended. Please sign in again.',
  403: 'You don’t have permission to do that.',
  404: 'We couldn’t find that item. It may have been deleted.',
  409: 'That conflicts with something that already exists.',
  413: 'That file is too large.',
  429: 'Too many attempts. Please wait a few minutes and try again.',
}

export function getErrorMessage(error: AnyError, fallback = 'Something went wrong. Please try again.'): string {
  if (!error) return fallback
  if (isFetchError(error)) {
    if (error.status === 'FETCH_ERROR') return 'Can’t reach the server. Check your connection and that the API is running.'
    if (error.status === 'TIMEOUT_ERROR') return 'The server took too long to respond. Please try again.'
    if (error.status === 'PARSING_ERROR') return 'The server sent an unexpected response.'
    const body = bodyOf(error)
    if (typeof error.status === 'number') {
      if (error.status >= 500) return 'The server ran into a problem. Please try again in a moment.'
      if (body?.message && error.status !== 401) return body.message
      return STATUS_MESSAGES[error.status] ?? body?.message ?? fallback
    }
    return body?.message ?? fallback
  }
  if (error instanceof Error && error.message) return error.message
  return fallback
}

export function getFieldErrors(error: AnyError): ApiFieldError[] {
  if (!isFetchError(error)) return []
  const errors = bodyOf(error)?.errors
  return Array.isArray(errors) ? errors.filter((item) => typeof item?.path === 'string') : []
}

export function applyFieldErrors<T extends FieldValues>(
  error: AnyError,
  setError: UseFormSetError<T>,
  knownFields: readonly string[],
): boolean {
  let applied = false
  for (const item of getFieldErrors(error)) {
    const path = item.path.replace(/^body\./, '')
    const root = path.split('.')[0]
    if (!knownFields.includes(root)) continue
    setError(path as Path<T>, { type: 'server', message: item.message })
    applied = true
  }
  return applied
}
