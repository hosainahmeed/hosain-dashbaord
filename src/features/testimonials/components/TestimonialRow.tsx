import { Pencil, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { IconButton, Switch, Thumb } from '@/components/ui'
import type { Testimonial } from '@/features/testimonials/types'

type TestimonialRowProps = {
  item: Testimonial
  controls: ReactNode
  onEdit: () => void
  onDelete: () => void
  onTogglePublished: (value: boolean) => void
}

export function TestimonialRow({ item, controls, onEdit, onDelete, onTogglePublished }: TestimonialRowProps) {
  const byline = [item.role, item.company].filter(Boolean).join(', ')
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-divider py-3 sm:flex-nowrap sm:rounded-[14px] sm:px-2 sm:hover:bg-fill">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <Thumb src={item.avatar} name={item.name} round />
        <div className="min-w-0">
          <button
            type="button"
            onClick={onEdit}
            className="block max-w-full truncate text-left text-[15px] font-semibold text-text hover:text-accent"
          >
            {item.name}
            {byline && <span className="font-normal text-text-3"> · {byline}</span>}
          </button>
          <p className="mt-0.5 line-clamp-2 text-[13px] leading-5 text-text-2">“{item.quote}”</p>
        </div>
      </div>
      <div className="flex w-full items-center justify-between gap-1 sm:w-auto">
        <Switch checked={item.published} onCheckedChange={onTogglePublished} ariaLabel={`Published: ${item.name}`} />
        <span className="flex items-center">
          {controls}
          <IconButton small label={`Edit testimonial from ${item.name}`} icon={<Pencil className="size-4" />} onClick={onEdit} />
          <IconButton
            small
            variant="danger"
            label={`Delete testimonial from ${item.name}`}
            icon={<Trash2 className="size-4" />}
            onClick={onDelete}
          />
        </span>
      </div>
    </div>
  )
}
