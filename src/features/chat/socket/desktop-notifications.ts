import { useSyncExternalStore } from 'react'

type Permission = NotificationPermission | 'unsupported'

const listeners = new Set<() => void>()

const supported = () => typeof window !== 'undefined' && 'Notification' in window

const currentPermission = (): Permission => (supported() ? Notification.permission : 'unsupported')

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useDesktopNotificationPermission(): Permission {
  return useSyncExternalStore(subscribe, currentPermission, () => 'unsupported' as const)
}

export async function requestDesktopNotifications(): Promise<Permission> {
  if (!supported()) return 'unsupported'
  try {
    await Notification.requestPermission()
  } catch {
    /* the browser refused to ask */
  }
  listeners.forEach((listener) => listener())
  return currentPermission()
}

type DesktopNotice = { title: string; body: string; tag: string; onClick: () => void }

export function showDesktopNotification({ title, body, tag, onClick }: DesktopNotice) {
  if (currentPermission() !== 'granted') return
  try {
    const notice = new Notification(title, { body, tag })
    notice.onclick = () => {
      window.focus()
      onClick()
      notice.close()
    }
  } catch {
    /* some browsers only allow notifications from a service worker */
  }
}
