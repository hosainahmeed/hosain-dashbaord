import { useSyncExternalStore } from 'react'

export const isPageVisible = () => document.visibilityState === 'visible'

const subscribe = (listener: () => void) => {
  document.addEventListener('visibilitychange', listener)
  return () => document.removeEventListener('visibilitychange', listener)
}

export function usePageVisible(): boolean {
  return useSyncExternalStore(subscribe, isPageVisible, () => true)
}
