import type { ApiMeta } from '@/app/base-api'
import type { TrackedLink } from '@/features/links/types'
import type { Message } from '@/features/messages/types'

export type Geo = {
  country: string | null
  countryCode: string | null
  region: string | null
  city: string | null
  timezone: string | null
  latitude: number | null
  longitude: number | null
}

export type Network = { asn: number | null; org: string | null }

export type DeviceType = 'desktop' | 'mobile' | 'tablet' | 'bot' | 'unknown'

export type Device = {
  browser: string | null
  browserVersion: string | null
  os: string | null
  osVersion: string | null
  deviceType: DeviceType
  screen: string | null
}

export type Utm = { source?: string; medium?: string; campaign?: string; term?: string; content?: string }

export type Visitor = {
  _id: string
  visitorId: string
  label?: string
  note?: string
  tags: string[]
  trackedLink?: { _id: string; code: string; label: string; company?: string } | null
  firstSeenAt: string
  lastSeenAt: string
  sessionsCount: number
  pageViews: number
  totalDurationMs: number
  projectsViewed: string[]
  cvDownloaded: boolean
  contactClicked: boolean
  messageIds: string[]
  geo: Geo
  network: Network
  device: Device
  language: string | null
  timezone: string | null
  firstReferrer: string | null
  firstUtm: Utm | null
  isReturning: boolean
  online: boolean
}

export type LiveVisitor = Visitor & { currentPath: string }

export type TrackEventType =
  | 'page_view'
  | 'page_leave'
  | 'project_view'
  | 'cv_download'
  | 'contact_click'
  | 'outbound_click'
  | 'form_submit'

export type SessionEvent = {
  _id: string
  sessionId: string
  visitorId: string
  type: TrackEventType
  path: string
  projectSlug?: string
  durationMs?: number
  scrollDepth?: number
  at: string
}

export type Session = {
  _id: string
  visitorId: string
  startedAt: string
  lastActivityAt: string
  durationMs: number
  entryPath: string
  exitPath: string
  currentPath: string
  pageCount: number
  referrer: string | null
  referrerHost: string | null
  utm: Utm | null
  trackedLinkCode: string | null
  ip: string | null
  ipHash: string
  geo: Geo
  network: Network
  device: Device
  language: string | null
  timezone: string | null
}

export type SessionWithEvents = Session & { events: SessionEvent[] }

export type VisitorDetail = {
  visitor: Visitor
  sessions: SessionWithEvents[]
  messages: Message[]
  trackedLink: TrackedLink | null
}

export type VisitorSort = 'lastSeen' | 'pageViews' | 'duration'

export type VisitorFlag = 'returning' | 'cv' | 'identified' | 'online'

export type VisitorListParams = {
  page: number
  limit: number
  q?: string
  country?: string
  source?: string
  returning?: boolean
  cv?: boolean
  identified?: boolean
  online?: boolean
  sort?: VisitorSort
}

export type VisitorList = { items: Visitor[]; meta: ApiMeta }

export type VisitorInput = { label?: string; note?: string; tags?: string[] }
