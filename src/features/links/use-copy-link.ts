import { useCallback } from 'react'
import { useToast } from '@/components/ui'
import { copyText } from '@/lib/clipboard'

export function useCopyLink() {
  const toast = useToast()
  return useCallback(
    async (url: string) => {
      if (await copyText(url)) toast.success('Link copied')
      else toast.error('Couldn’t copy the link. Select it and copy it manually.')
    },
    [toast],
  )
}
