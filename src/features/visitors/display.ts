import { Bot, HelpCircle, Monitor, Smartphone, Tablet, type LucideIcon } from 'lucide-react'
import type { Device, DeviceType, Geo, Utm, Visitor } from '@/features/visitors/types'

export function visitorName(visitor: Pick<Visitor, 'label' | 'trackedLink' | 'network' | 'geo'>): string {
  const label = visitor.label?.trim() || visitor.trackedLink?.label
  if (label) return label
  const org = visitor.network.org || 'Unknown network'
  return visitor.geo.city ? `${org} · ${visitor.geo.city}` : org
}

export function hostOf(url: string | null | undefined): string | null {
  if (!url) return null
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}

export function sourceLabel(referrer: string | null | undefined, utm: Utm | null | undefined): string {
  const host = hostOf(referrer) ?? (referrer ? referrer.replace(/^www\./, '') : 'Direct')
  return utm?.campaign ? `${host} · ${utm.campaign}` : host
}

export function placeLabel(geo: Geo): string {
  return [geo.city, geo.region, geo.country].filter(Boolean).join(', ') || 'Unknown location'
}

const DEVICE_LABEL: Record<DeviceType, string> = {
  desktop: 'Desktop',
  mobile: 'Mobile',
  tablet: 'Tablet',
  bot: 'Bot',
  unknown: 'Unknown device',
}

export const DEVICE_ICON: Record<DeviceType, LucideIcon> = {
  desktop: Monitor,
  mobile: Smartphone,
  tablet: Tablet,
  bot: Bot,
  unknown: HelpCircle,
}

export function deviceLabel(device: Device): string {
  return [DEVICE_LABEL[device.deviceType] ?? DEVICE_LABEL.unknown, device.browser].filter(Boolean).join(' · ')
}

export function versioned(name: string | null, version: string | null): string | null {
  if (!name) return null
  return version ? `${name} ${version.split('.')[0]}` : name
}

export function utmLabel(utm: Utm | null | undefined): string | null {
  if (!utm) return null
  const parts = [utm.source, utm.medium, utm.campaign].filter(Boolean)
  return parts.length ? parts.join(' / ') : null
}
