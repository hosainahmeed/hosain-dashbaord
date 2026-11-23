import type { Message } from '@/features/messages/types'

export type RangeDays = 7 | 30 | 90

export type Overview = {
  counts: {
    projects: number
    publishedProjects: number
    experience: number
    testimonials: number
    skills: number
    unreadMessages: number
    totalMessages: number
  }
  range: { days: number; from: string; to: string }
  totals: {
    pageViews: number
    uniqueVisitors: number
    projectViews: number
    cvDownloads: number
    contactClicks: number
  }
  daily: { date: string; pageViews: number; uniqueVisitors: number }[]
  topProjects: { slug: string; title: string; views: number }[]
  topReferrers: { referrer: string; count: number }[]
  recentMessages: Message[]
  liveVisitors: number
  identifiedVisitors: number
  topCountries: { countryCode: string; country: string; count: number }[]
  topOrganizations: { org: string; count: number }[]
  unreadNotifications: number
}
