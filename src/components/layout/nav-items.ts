import {
  BriefcaseBusiness,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Link2,
  MessageSquareQuote,
  MessagesSquare,
  Settings,
  Sparkles,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = { to: string; label: string; icon: LucideIcon; end?: boolean; badge?: 'unread' | 'live' | 'chat' }

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/chat', label: 'Live chat', icon: MessagesSquare, badge: 'chat' },
  { to: '/visitors', label: 'Visitors', icon: Users, badge: 'live' },
  { to: '/links', label: 'Tracked links', icon: Link2 },
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/experience', label: 'Experience', icon: BriefcaseBusiness },
  { to: '/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/skills', label: 'Skills', icon: Sparkles },
  { to: '/messages', label: 'Messages', icon: Inbox, badge: 'unread' },
  { to: '/settings', label: 'Settings', icon: Settings },
]
