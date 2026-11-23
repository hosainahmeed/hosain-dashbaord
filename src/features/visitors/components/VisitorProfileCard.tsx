import { Link2, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '@/components/ui'
import { OnlineDot, VisitorBadges } from '@/features/visitors/components/VisitorBadges'
import { VisitorLabelEditor } from '@/features/visitors/components/VisitorLabelEditor'
import { VisitorNotes } from '@/features/visitors/components/VisitorNotes'
import { visitorName } from '@/features/visitors/display'
import type { VisitorDetail } from '@/features/visitors/types'
import { formatRelative } from '@/lib/format'

type VisitorProfileCardProps = { detail: VisitorDetail }

export function VisitorProfileCard({ detail }: VisitorProfileCardProps) {
  const { visitor, messages } = detail
  const link = detail.trackedLink ?? visitor.trackedLink ?? null

  return (
    <Card>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <VisitorLabelEditor id={visitor._id} label={visitor.label ?? ''} displayName={visitorName(visitor)} />
          <p className="flex flex-wrap items-center gap-2 text-[13px] text-text-3">
            <OnlineDot online={visitor.online} />
            {visitor.online ? 'Online now' : `Last seen ${formatRelative(visitor.lastSeenAt)}`}
          </p>
          <VisitorBadges visitor={visitor} />
        </div>

        {link && (
          <div className="flex items-start gap-3 rounded-[14px] bg-fill p-3.5">
            <Link2 className="mt-0.5 size-4 shrink-0 text-text-3" aria-hidden="true" />
            <div className="min-w-0 flex-1 text-[14px]">
              <p className="text-text-3">Arrived through your tracked link</p>
              <p className="truncate font-medium text-text">
                {link.label}
                {link.company && <span className="text-text-2"> · {link.company}</span>}
              </p>
            </div>
            <Link
              to={`/links?link=${link._id}`}
              className="flex min-h-11 shrink-0 items-center rounded-full px-3 text-[13px] font-semibold text-accent hover:bg-fill hover:text-accent-hover"
            >
              View link
            </Link>
          </div>
        )}

        {messages.length > 0 && (
          <div className="flex flex-col gap-1">
            <h3 className="text-[13px] font-medium text-text-2">Messages</h3>
            <ul className="-mx-2 flex flex-col">
              {messages.map((message) => (
                <li key={message._id}>
                  <Link
                    to={`/messages/${message._id}`}
                    className="flex min-h-11 items-center gap-3 rounded-[12px] px-2 py-2 transition-colors duration-150 hover:bg-fill"
                  >
                    <Mail className="size-4 shrink-0 text-text-3" aria-hidden="true" />
                    <span className="min-w-0 flex-1 truncate text-[14px] text-text">
                      {message.subject?.trim() || message.message.split('\n')[0]}
                    </span>
                    <time dateTime={message.createdAt} className="shrink-0 text-[12px] text-text-3">
                      {formatRelative(message.createdAt)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <VisitorNotes id={visitor._id} note={visitor.note ?? ''} tags={visitor.tags} />
      </div>
    </Card>
  )
}
