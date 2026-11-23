import { Pencil, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { IconButton, Switch, Thumb } from '@/components/ui'
import type { Skill } from '@/features/skills/types'

type SkillRowProps = {
  item: Skill
  controls: ReactNode
  onEdit: () => void
  onDelete: () => void
  onTogglePublished: (value: boolean) => void
}

export function SkillRow({ item, controls, onEdit, onDelete, onTogglePublished }: SkillRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-divider py-2 sm:flex-nowrap sm:rounded-[14px] sm:px-2 sm:hover:bg-fill">
      <div className="flex min-w-0 flex-1 basis-full items-center gap-3 sm:basis-auto">
        <Thumb src={item.icon} name={item.name} contain className="size-10" />
        <button
          type="button"
          onClick={onEdit}
          className="min-w-0 truncate text-left text-[15px] font-medium text-text hover:text-accent"
        >
          {item.name}
        </button>
      </div>
      <div className="flex w-full items-center justify-between sm:w-auto sm:gap-1">
        <Switch checked={item.published} onCheckedChange={onTogglePublished} ariaLabel={`Published: ${item.name}`} />
        <span className="flex items-center">
          {controls}
          <IconButton small label={`Edit ${item.name}`} icon={<Pencil className="size-4" />} onClick={onEdit} />
          <IconButton
            small
            variant="danger"
            label={`Delete ${item.name}`}
            icon={<Trash2 className="size-4" />}
            onClick={onDelete}
          />
        </span>
      </div>
    </div>
  )
}
