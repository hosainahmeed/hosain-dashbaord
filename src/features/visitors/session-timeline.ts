import {
  DoorOpen,
  Download,
  ExternalLink,
  Eye,
  FolderOpen,
  Mail,
  Send,
  type LucideIcon,
} from 'lucide-react'
import type { SessionEvent, TrackEventType } from '@/features/visitors/types'

export type TimelineItem = SessionEvent

export const EVENT_META: Record<TrackEventType, { label: string; icon: LucideIcon }> = {
  page_view: { label: 'Viewed', icon: Eye },
  page_leave: { label: 'Left', icon: DoorOpen },
  project_view: { label: 'Opened project', icon: FolderOpen },
  cv_download: { label: 'Downloaded your CV', icon: Download },
  contact_click: { label: 'Clicked a contact link', icon: Mail },
  outbound_click: { label: 'Clicked an outbound link', icon: ExternalLink },
  form_submit: { label: 'Sent the contact form', icon: Send },
}

/** Folds each page_leave into the page_view it closes, so a view shows its time spent and scroll depth. */
export function buildTimeline(events: SessionEvent[]): TimelineItem[] {
  const sorted = [...events].sort((a, b) => Date.parse(a.at) - Date.parse(b.at))
  const items: TimelineItem[] = []
  const openViews = new Map<string, TimelineItem>()

  for (const event of sorted) {
    if (event.type === 'page_leave') {
      const view = openViews.get(event.path)
      if (view) {
        view.durationMs ??= event.durationMs
        view.scrollDepth ??= event.scrollDepth
        openViews.delete(event.path)
        continue
      }
    }
    const item: TimelineItem = { ...event }
    items.push(item)
    if (event.type === 'page_view') openViews.set(event.path, item)
  }
  return items
}
