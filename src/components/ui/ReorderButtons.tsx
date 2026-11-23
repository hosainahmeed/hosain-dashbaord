import { ChevronDown, ChevronUp } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'

type ReorderButtonsProps = {
  index: number
  count: number
  itemLabel: string
  onMove: (from: number, to: number) => void
  disabled?: boolean
}

export function ReorderButtons({ index, count, itemLabel, onMove, disabled }: ReorderButtonsProps) {
  return (
    <span className="flex shrink-0 items-center">
      <IconButton
        small
        label={`Move ${itemLabel} up`}
        icon={<ChevronUp className="size-4" />}
        disabled={disabled || index === 0}
        onClick={() => onMove(index, index - 1)}
      />
      <IconButton
        small
        label={`Move ${itemLabel} down`}
        icon={<ChevronDown className="size-4" />}
        disabled={disabled || index === count - 1}
        onClick={() => onMove(index, index + 1)}
      />
    </span>
  )
}
