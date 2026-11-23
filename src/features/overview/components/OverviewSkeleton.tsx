import { Skeleton } from '@/components/ui'

export function OverviewSkeleton() {
  return (
    <div className="flex flex-col gap-4" role="status" aria-label="Loading overview">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="flex h-[112px] flex-col justify-between rounded-[20px] bg-surface p-5">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-7 w-16" />
          </div>
        ))}
      </div>
      <div className="rounded-[20px] bg-surface p-6">
        <Skeleton className="mb-6 h-4 w-40" />
        <Skeleton className="h-64 w-full rounded-[14px]" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="flex flex-col gap-3 rounded-[20px] bg-surface p-6">
            <Skeleton className="mb-2 h-4 w-32" />
            {Array.from({ length: 4 }, (_, row) => (
              <Skeleton key={row} className="h-9 w-full" />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
