import { Pencil, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { IconButton, StatusChip, Switch, Thumb } from '@/components/ui'
import type { Experience } from '@/features/experience/types'
import { formatMonth } from '@/lib/format'

type ExperienceRowProps = {
  item: Experience
  controls: ReactNode
  onEdit: () => void
  onDelete: () => void
  onTogglePublished: (value: boolean) => void
}

export function ExperienceRow({ item, controls, onEdit, onDelete, onTogglePublished }: ExperienceRowProps) {
  const period = `${formatMonth(item.startDate)} – ${item.endDate ? formatMonth(item.endDate) : 'Present'}`
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-divider py-3 sm:flex-nowrap sm:rounded-[14px] sm:px-2 sm:hover:bg-fill">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Thumb src={item.logo} name={item.company} contain />
        <div className="min-w-0">
          <button
            type="button"
            onClick={onEdit}
            className="block max-w-full truncate text-left text-[15px] font-semibold text-text hover:text-accent"
          >
            {item.role}
          </button>
          <p className="truncate text-[13px] text-text-3">
            {item.company} · {period}
          </p>
        </div>
      </div>
      <StatusChip className="hidden md:inline-flex">{item.employmentType}</StatusChip>
      <div className="flex w-full items-center justify-between gap-1 sm:w-auto">
        <Switch checked={item.published} onCheckedChange={onTogglePublished} ariaLabel={`Published: ${item.role} at ${item.company}`} />
        <span className="flex items-center">
          {controls}
          <IconButton small label={`Edit ${item.role}`} icon={<Pencil className="size-4" />} onClick={onEdit} />
          <IconButton
            small
            variant="danger"
            label={`Delete ${item.role}`}
            icon={<Trash2 className="size-4" />}
            onClick={onDelete}
          />
        </span>
      </div>
    </div>
  )
}
