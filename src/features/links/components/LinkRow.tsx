import { Copy, Pencil, Trash2, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { IconButton, StatusChip, Switch, iconButtonStyles } from '@/components/ui'
import type { TrackedLink } from '@/features/links/types'
import { cn } from '@/lib/cn'
import { formatNumber, formatRelative } from '@/lib/format'

export const LINK_GRID =
  'xl:grid xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_64px_120px_64px_192px] xl:items-center xl:gap-4'

type LinkRowProps = {
  link: TrackedLink
  highlighted: boolean
  onToggleActive: (active: boolean) => void
  onCopy: () => void
  onEdit: () => void
  onDelete: () => void
}

export function LinkRow({ link, highlighted, onToggleActive, onCopy, onEdit, onDelete }: LinkRowProps) {
  const who = [link.company, link.email].filter(Boolean).join(' · ')
  return (
    <div
      id={`link-${link._id}`}
      className={cn(
        'flex scroll-mt-28 flex-col gap-3 rounded-[20px] bg-surface p-4 transition-colors duration-300',
        'xl:rounded-[14px] xl:bg-transparent xl:px-3 xl:py-2.5 xl:hover:bg-fill',
        highlighted && 'bg-surface-hover xl:bg-fill-hover',
        LINK_GRID,
      )}
    >
      <div className="min-w-0">
        <p className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onEdit}
            className={cn('truncate text-left text-[15px] font-semibold hover:text-accent', link.active ? 'text-text' : 'text-text-3')}
          >
            {link.label}
          </button>
          {!link.active && <StatusChip>Paused</StatusChip>}
        </p>
        {who && <p className="truncate text-[13px] text-text-3">{who}</p>}
      </div>
      <p className="truncate font-mono text-[13px] text-text-2" title={link.url}>
        {link.targetPath}
      </p>
      <p className="flex gap-4 text-[13px] text-text-2 xl:contents">
        <span className="tabular-nums xl:text-right">
          {formatNumber(link.opens)}
          <span className="text-text-3 xl:sr-only"> {link.opens === 1 ? 'open' : 'opens'}</span>
        </span>
        <span className="text-text-3 xl:text-right">
          {link.lastOpenedAt ? (
            <>
              <span className="xl:sr-only">Last opened </span>
              <time dateTime={link.lastOpenedAt}>{formatRelative(link.lastOpenedAt)}</time>
            </>
          ) : (
            'Not opened yet'
          )}
        </span>
      </p>
      <div className="flex items-center justify-between gap-2 xl:contents">
        <span className="flex items-center gap-1 xl:justify-center">
          <Switch checked={link.active} onCheckedChange={onToggleActive} ariaLabel={`Active: ${link.label}`} />
          <span className="text-[13px] text-text-3 xl:hidden">Active</span>
        </span>
        <span className="flex items-center justify-end">
          <IconButton small label={`Copy link for ${link.label}`} icon={<Copy className="size-4" />} onClick={onCopy} />
          <Link
            to={`/visitors?q=${encodeURIComponent(link.label)}`}
            aria-label={`View visitors from ${link.label}’s link`}
            title="View visitors"
            className={iconButtonStyles('ghost', true)}
          >
            <Users className="size-4" />
          </Link>
          <IconButton small label={`Edit ${link.label}`} icon={<Pencil className="size-4" />} onClick={onEdit} />
          <IconButton small variant="danger" label={`Delete ${link.label}`} icon={<Trash2 className="size-4" />} onClick={onDelete} />
        </span>
      </div>
    </div>
  )
}
