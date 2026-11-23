import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { formatNumber } from '@/lib/format'

type StatCardProps = { label: string; value: number; hint?: ReactNode; to?: string; live?: boolean }

export function StatCard({ label, value, hint, to, live }: StatCardProps) {
  const body = (
    <>
      <p className="flex items-center gap-2 text-[13px] font-medium text-text-3">
        {live && <span aria-hidden="true" className="size-2 rounded-full bg-success" />}
        {label}
      </p>
      <div>
        <p className="text-[28px] leading-none font-bold tracking-[-0.03em] tabular-nums text-text">
          {formatNumber(value)}
        </p>
        {hint && <p className="mt-1.5 text-[12px] text-text-3">{hint}</p>}
      </div>
    </>
  )
  const classes = 'flex flex-col justify-between gap-3 rounded-[20px] bg-surface p-5'
  if (to) {
    return (
      <Link to={to} className={`${classes} transition-colors duration-150 hover:bg-surface-hover`}>
        {body}
      </Link>
    )
  }
  return <div className={classes}>{body}</div>
}
