import { GripVertical } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { ReorderButtons } from '@/components/ui/ReorderButtons'
import { moveItem } from '@/lib/array'
import { cn } from '@/lib/cn'

type SortableListProps<T> = {
  items: readonly T[]
  getKey: (item: T) => string
  getLabel: (item: T) => string
  onReorder: (items: T[]) => void
  renderItem: (item: T, controls: ReactNode) => ReactNode
  disabled?: boolean
  className?: string
}

export function SortableList<T>({
  items,
  getKey,
  getLabel,
  onReorder,
  renderItem,
  disabled,
  className,
}: SortableListProps<T>) {
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const [overIndex, setOverIndex] = useState<number | null>(null)

  const move = (from: number, to: number) => {
    if (from !== to) onReorder(moveItem(items, from, to))
  }

  const reset = () => {
    setDragIndex(null)
    setOverIndex(null)
  }

  return (
    <ul className={cn('flex flex-col', className)}>
      {items.map((item, index) => {
        const controls = disabled ? null : (
          <span className="flex shrink-0 items-center">
            <span
              aria-hidden="true"
              className="hidden size-9 cursor-grab items-center justify-center text-text-3 hover:text-text active:cursor-grabbing md:flex"
            >
              <GripVertical className="size-4" />
            </span>
            <ReorderButtons index={index} count={items.length} itemLabel={getLabel(item)} onMove={move} />
          </span>
        )
        return (
          <li
            key={getKey(item)}
            draggable={!disabled}
            onDragStart={(event) => {
              event.dataTransfer.effectAllowed = 'move'
              event.dataTransfer.setData('text/plain', String(index))
              setDragIndex(index)
            }}
            onDragOver={(event) => {
              if (dragIndex === null) return
              event.preventDefault()
              setOverIndex(index)
            }}
            onDrop={(event) => {
              event.preventDefault()
              if (dragIndex !== null) move(dragIndex, index)
              reset()
            }}
            onDragEnd={reset}
            className={cn(
              'relative transition-opacity duration-150',
              dragIndex === index && 'opacity-40',
              overIndex === index &&
                dragIndex !== null &&
                dragIndex !== index &&
                (dragIndex < index
                  ? 'after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:bg-accent'
                  : 'before:absolute before:inset-x-0 before:-top-px before:h-0.5 before:rounded-full before:bg-accent'),
            )}
          >
            {renderItem(item, controls)}
          </li>
        )
      })}
    </ul>
  )
}
