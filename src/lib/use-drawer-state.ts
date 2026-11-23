import { useCallback, useState } from 'react'

type DrawerState<T> = { open: boolean; item: T | null; key: number }

export function useDrawerState<T>() {
  const [state, setState] = useState<DrawerState<T>>({ open: false, item: null, key: 0 })

  const openWith = useCallback((item: T | null) => {
    setState((current) => ({ open: true, item, key: current.key + 1 }))
  }, [])

  const close = useCallback(() => {
    setState((current) => ({ ...current, open: false }))
  }, [])

  return { ...state, openWith, close }
}
