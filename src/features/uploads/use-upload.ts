import { useCallback, useState } from 'react'
import { useAppSelector } from '@/app/store'
import { selectToken } from '@/features/auth/slice'
import { useSession } from '@/features/auth/use-session'
import type { UploadFolder, UploadKind, UploadResult } from '@/features/uploads/types'
import { validateFile } from '@/features/uploads/validate'
import { API_BASE_URL } from '@/lib/env'

type UploadBody = { success?: boolean; message?: string; data?: UploadResult }

function parseBody(text: string): UploadBody {
  try {
    return JSON.parse(text) as UploadBody
  } catch {
    return {}
  }
}

function send(
  file: File,
  folder: UploadFolder,
  token: string | null,
  onProgress: (percent: number) => void,
): Promise<{ status: number; body: UploadBody }> {
  return new Promise((resolve, reject) => {
    const form = new FormData()
    form.append('file', file)
    form.append('folder', folder)
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `${API_BASE_URL}/uploads`)
    if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`)
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100))
    }
    xhr.onload = () => resolve({ status: xhr.status, body: parseBody(xhr.responseText) })
    xhr.onerror = () => reject(new Error('Can’t reach the server. Check your connection and try again.'))
    xhr.ontimeout = () => reject(new Error('The upload timed out. Please try again.'))
    xhr.timeout = 120_000
    xhr.send(form)
  })
}

export function useUpload(folder: UploadFolder, kind: UploadKind = 'image') {
  const token = useAppSelector(selectToken)
  const { signOut } = useSession()
  const [progress, setProgress] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  const upload = useCallback(
    async (file: File): Promise<UploadResult | null> => {
      const invalid = validateFile(file, kind)
      if (invalid) {
        setError(invalid)
        return null
      }
      setError(null)
      setProgress(0)
      try {
        const { status, body } = await send(file, folder, token, setProgress)
        if (status === 401) {
          signOut()
          return null
        }
        if (status < 200 || status >= 300 || !body.data?.url) {
          setError(status >= 500 || !body.message ? 'Upload failed. Please try again.' : body.message)
          return null
        }
        return body.data
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : 'Upload failed. Please try again.')
        return null
      } finally {
        setProgress(null)
      }
    },
    [folder, kind, token, signOut],
  )

  return { upload, progress, uploading: progress !== null, error, clearError: () => setError(null) }
}
