import { cn } from '@/lib/cn'

type SkeletonProps = { className?: string }

export function Skeleton({ className }: SkeletonProps) {
  return <div aria-hidden="true" className={cn('skeleton rounded-[10px]', className)} />
}

type SkeletonRowsProps = { rows?: number; className?: string }

export function SkeletonRows({ rows = 5, className }: SkeletonRowsProps) {
  return (
    <div className={cn('flex flex-col', className)} role="status" aria-label="Loading">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-4 py-3.5">
          <Skeleton className="size-11 shrink-0 rounded-[12px]" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3.5 w-2/5" />
            <Skeleton className="h-3 w-1/4" />
          </div>
          <Skeleton className="hidden h-7 w-20 rounded-full sm:block" />
        </div>
      ))}
    </div>
  )
}
