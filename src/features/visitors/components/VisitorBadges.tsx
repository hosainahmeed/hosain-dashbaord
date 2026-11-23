import { Download, Mail, Repeat } from 'lucide-react'
import { StatusChip } from '@/components/ui'
import type { Visitor } from '@/features/visitors/types'

type VisitorBadgesProps = {
  visitor: Pick<Visitor, 'cvDownloaded' | 'isReturning' | 'messageIds'>
}

export function VisitorBadges({ visitor }: VisitorBadgesProps) {
  const hasMessage = visitor.messageIds.length > 0
  if (!visitor.cvDownloaded && !visitor.isReturning && !hasMessage) return null
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {visitor.cvDownloaded && (
        <StatusChip tone="accent" className="gap-1">
          <Download className="size-3" aria-hidden="true" />
          CV
        </StatusChip>
      )}
      {visitor.isReturning && (
        <StatusChip className="gap-1">
          <Repeat className="size-3" aria-hidden="true" />
          Returning
        </StatusChip>
      )}
      {hasMessage && (
        <StatusChip tone="success" className="gap-1">
          <Mail className="size-3" aria-hidden="true" />
          Message
        </StatusChip>
      )}
    </span>
  )
}

export function OnlineDot({ online }: { online: boolean }) {
  if (!online) return null
  return (
    <span className="relative flex size-2 shrink-0" title="Online now">
      <span aria-hidden="true" className="size-2 rounded-full bg-success" />
      <span className="sr-only">Online now</span>
    </span>
  )
}
