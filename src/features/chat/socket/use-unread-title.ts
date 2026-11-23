import { useEffect } from 'react'

const PREFIX = /^\(\d+\+?\) /

export function useUnreadTitle(count: number) {
  useEffect(() => {
    const base = document.title.replace(PREFIX, '')
    document.title = count > 0 ? `(${count > 99 ? '99+' : count}) ${base}` : base
  }, [count])

  useEffect(
    () => () => {
      document.title = document.title.replace(PREFIX, '')
    },
    [],
  )
}
