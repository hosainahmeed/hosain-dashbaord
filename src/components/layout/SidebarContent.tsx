import { ArrowUpRight, CircleUserRound, LogOut } from 'lucide-react'
import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { BrandMark } from '@/components/layout/BrandMark'
import { NAV_ITEMS } from '@/components/layout/nav-items'
import { useSession } from '@/features/auth/use-session'
import { useGetChatUnreadCountQuery } from '@/features/chat/api'
import { useGetUnreadCountQuery } from '@/features/messages/api'
import { useGetLiveVisitorsQuery } from '@/features/visitors/api'
import { cn } from '@/lib/cn'
import { SITE_URL } from '@/lib/env'

const rowClass =
  'flex min-h-11 items-center gap-3 rounded-full px-4 text-[14px] font-medium transition-colors duration-150'

const navClass = ({ isActive }: { isActive: boolean }) =>
  cn(rowClass, isActive ? 'bg-fill-hover text-text' : 'text-text-2 hover:bg-fill hover:text-text')

function CountPill({ count, label = 'unread' }: { count: number; label?: string }) {
  if (count <= 0) return null
  return (
    <span className="min-w-6 rounded-full bg-accent px-1.5 text-center text-[12px] leading-5 font-semibold tabular-nums text-on-accent">
      {count > 99 ? '99+' : count}
      <span className="sr-only"> {label}</span>
    </span>
  )
}

type SidebarContentProps = { onNavigate?: () => void; header?: ReactNode }

export function SidebarContent({ onNavigate, header }: SidebarContentProps) {
  const { signOut } = useSession()
  const { data: unread = 0 } = useGetUnreadCountQuery(undefined, { pollingInterval: 60_000 })
  const { data: chatUnread = 0 } = useGetChatUnreadCountQuery()
  const { data: live } = useGetLiveVisitorsQuery(undefined, { pollingInterval: 30_000, skipPollingIfUnfocused: true })
  const liveCount = live?.length ?? 0

  return (
    <div className="flex h-full flex-col px-3 pt-5 pb-4">
      <div className="flex min-h-11 items-center justify-between px-4">
        <BrandMark />
        {header}
      </div>
      <nav aria-label="Main" className="mt-8 flex-1">
        <ul className="flex flex-col gap-0.5">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end, badge }) => (
            <li key={to}>
              <NavLink to={to} end={end} className={navClass} onClick={onNavigate}>
                <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                <span className="flex-1">{label}</span>
                {badge === 'unread' && <CountPill count={unread} />}
                {badge === 'chat' && <CountPill count={chatUnread} label="unread chats" />}
                {badge === 'live' && liveCount > 0 && (
                  <span className="flex items-center gap-1.5 rounded-full bg-success/12 px-2 text-[12px] leading-5 font-semibold tabular-nums text-success">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
                    {liveCount > 99 ? '99+' : liveCount}
                    <span className="sr-only"> online now</span>
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-6 flex flex-col gap-0.5 border-t border-divider pt-4">
        <NavLink to="/account" className={navClass} onClick={onNavigate}>
          <CircleUserRound className="size-[18px] shrink-0" aria-hidden="true" />
          Account
        </NavLink>
        <a
          href={SITE_URL}
          target="_blank"
          rel="noreferrer"
          className={cn(rowClass, 'text-text-2 hover:bg-fill hover:text-text')}
        >
          <ArrowUpRight className="size-[18px] shrink-0" aria-hidden="true" />
          View site
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <button
          type="button"
          onClick={signOut}
          className={cn(rowClass, 'text-left text-text-2 hover:bg-fill hover:text-danger')}
        >
          <LogOut className="size-[18px] shrink-0" aria-hidden="true" />
          Sign out
        </button>
      </div>
    </div>
  )
}
