import { useCallback, useState } from 'react'
import { Outlet, ScrollRestoration, useNavigation } from 'react-router-dom'
import { HeaderAccessoryContext } from '@/components/layout/header-accessory-context'
import { MobileNav } from '@/components/layout/MobileNav'
import { NavDrawerContext } from '@/components/layout/nav-drawer-context'
import { SidebarContent } from '@/components/layout/SidebarContent'
import { ChatSocketProvider } from '@/features/chat/socket/ChatSocketProvider'
import { NotificationBell } from '@/features/notifications/components/NotificationBell'
import { useNotificationAlerts } from '@/features/notifications/use-notification-alerts'
import { cn } from '@/lib/cn'

export function AppLayout() {
  const [navOpen, setNavOpen] = useState(false)
  const navigation = useNavigation()
  const openNav = useCallback(() => setNavOpen(true), [])
  const closeNav = useCallback(() => setNavOpen(false), [])
  useNotificationAlerts()

  return (
    <NavDrawerContext value={openNav}>
      <ChatSocketProvider>
        <div
          aria-hidden="true"
          className={cn(
            'fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent transition-[opacity,transform] duration-300',
            navigation.state === 'loading' ? 'scale-x-75 opacity-100' : 'scale-x-0 opacity-0',
          )}
        />
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-accent px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <div className="min-h-dvh lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
          <aside className="sticky top-0 hidden h-dvh overflow-y-auto lg:block">
            <SidebarContent />
          </aside>
          <main id="main" className="min-w-0 px-4 pb-10 sm:px-6 lg:px-10">
            <div className="mx-auto w-full max-w-[1200px]">
              <HeaderAccessoryContext value={<NotificationBell />}>
                <Outlet />
              </HeaderAccessoryContext>
            </div>
          </main>
        </div>
        <MobileNav open={navOpen} onClose={closeNav} />
        <ScrollRestoration />
      </ChatSocketProvider>
    </NavDrawerContext>
  )
}
