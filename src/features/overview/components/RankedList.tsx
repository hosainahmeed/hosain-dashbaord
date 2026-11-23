import type { ReactNode } from 'react'
import { formatNumber } from '@/lib/format'

type RankedItem = { key: string; label: ReactNode; value: number }

type RankedListProps = { items: RankedItem[]; empty: string; unit: string }

export function RankedList({ items, empty, unit }: RankedListProps) {
  if (!items.length) return <p className="py-6 text-center text-[14px] text-text-3">{empty}</p>
  const max = Math.max(...items.map((item) => item.value), 1)
  return (
    <ol className="flex flex-col gap-1">
      {items.map((item) => (
        <li key={item.key} className="relative flex min-h-11 items-center gap-3 overflow-hidden rounded-[12px] px-3">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 rounded-[12px] bg-accent/10"
            style={{ width: `${(item.value / max) * 100}%` }}
          />
          <span className="relative min-w-0 flex-1 truncate text-[14px] font-medium text-text">{item.label}</span>
          <span className="relative text-[13px] font-semibold tabular-nums text-text-2">
            {formatNumber(item.value)}
            <span className="sr-only"> {unit}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}
