import { formatNumber, formatShortDay } from '@/lib/format'

type TooltipEntry = { dataKey?: string | number; value?: number | string; color?: string }

export function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: TooltipEntry[]; label?: string | number }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-[12px] bg-surface-hover px-3.5 py-2.5 text-[13px] shadow-[var(--shadow-overlay)]">
      <p className="mb-1.5 font-semibold text-text">{formatShortDay(String(label))}</p>
      {payload.map((entry) => (
        <p key={String(entry.dataKey)} className="flex items-center gap-2 text-text-2">
          <span className="size-2 rounded-full" style={{ background: entry.color }} aria-hidden="true" />
          {entry.dataKey === 'pageViews' ? 'Page views' : 'Unique visitors'}
          <span className="ml-auto pl-4 font-semibold tabular-nums text-text">{formatNumber(Number(entry.value))}</span>
        </p>
      ))}
    </div>
  )
}
