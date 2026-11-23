import { Skeleton } from '@/components/ui'
import { useGetVisitorCountQuery } from '@/features/visitors/api'
import { formatNumber } from '@/lib/format'

type StatProps = { label: string; value: number | undefined; live?: boolean }

function Stat({ label, value, live }: StatProps) {
  return (
    <div className="flex flex-col gap-2 rounded-[20px] bg-surface p-4 sm:p-5">
      <p className="flex items-center gap-2 text-[13px] font-medium text-text-3">
        {live && <span aria-hidden="true" className="size-2 rounded-full bg-success" />}
        {label}
      </p>
      {value === undefined ? (
        <Skeleton className="h-7 w-12" />
      ) : (
        <p className="text-[24px] leading-7 font-bold tracking-[-0.03em] tabular-nums text-text">{formatNumber(value)}</p>
      )}
    </div>
  )
}

export function VisitorStats({ online }: { online: number | undefined }) {
  const { data: identified } = useGetVisitorCountQuery('identified')
  const { data: returning } = useGetVisitorCountQuery('returning')
  const { data: cv } = useGetVisitorCountQuery('cv')

  return (
    <section aria-label="Visitor totals" className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <Stat label="Online now" value={online} live />
      <Stat label="Identified" value={identified} />
      <Stat label="Returning" value={returning} />
      <Stat label="Downloaded CV" value={cv} />
    </section>
  )
}
