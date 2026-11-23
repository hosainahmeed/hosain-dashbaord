import { Link } from 'react-router-dom'
import { EVENT_META, type TimelineItem } from '@/features/visitors/session-timeline'
import type { ProjectLookup } from '@/features/visitors/use-project-lookup'
import { cn } from '@/lib/cn'
import { formatDuration, formatTime } from '@/lib/format'

type SessionEventRowProps = { item: TimelineItem; lookupProject: ProjectLookup }

const HIGHLIGHT = new Set(['cv_download', 'form_submit', 'contact_click'])

export function SessionEventRow({ item, lookupProject }: SessionEventRowProps) {
  const meta = EVENT_META[item.type] ?? EVENT_META.page_view
  const Icon = meta.icon
  const isPage = item.type === 'page_view' || item.type === 'page_leave'
  const project = item.type === 'project_view' && item.projectSlug ? lookupProject(item.projectSlug) : null
  const details = [
    !isPage && !project ? `on ${item.path}` : null,
    item.durationMs ? `${formatDuration(item.durationMs)} on page` : null,
    typeof item.scrollDepth === 'number' ? `scrolled ${Math.round(item.scrollDepth)}%` : null,
  ].filter(Boolean)

  return (
    <li className="flex gap-3 py-2">
      <Icon
        aria-hidden="true"
        className={cn('mt-0.5 size-4 shrink-0', HIGHLIGHT.has(item.type) ? 'text-accent' : 'text-text-3')}
      />
      <div className="min-w-0 flex-1">
        <p className="flex items-baseline gap-2 text-[14px] text-text">
          <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
            {meta.label}{' '}
            {project ? (
              <Link to={project.to} className="font-medium text-accent hover:text-accent-hover">
                {project.title}
              </Link>
            ) : (
              isPage && <span className="font-mono text-[13px] text-text-2">{item.path}</span>
            )}
          </span>
          <time dateTime={item.at} className="shrink-0 text-[12px] text-text-3 tabular-nums">
            {formatTime(item.at)}
          </time>
        </p>
        {details.length > 0 && (
          <p className="mt-0.5 text-[13px] [overflow-wrap:anywhere] text-text-3">{details.join(' · ')}</p>
        )}
      </div>
    </li>
  )
}
