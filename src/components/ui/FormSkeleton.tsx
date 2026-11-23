import { Skeleton } from '@/components/ui/Skeleton'

type FormSkeletonProps = { sections?: number[] }

export function FormSkeleton({ sections = [3, 1, 2] }: FormSkeletonProps) {
  return (
    <div className="flex flex-col gap-4" role="status" aria-label="Loading">
      {sections.map((rows, index) => (
        <div key={index} className="flex flex-col gap-4 rounded-[20px] bg-surface p-6">
          <Skeleton className="h-4 w-32" />
          {Array.from({ length: rows }, (_, row) => (
            <Skeleton key={row} className="h-11 w-full rounded-[12px]" />
          ))}
        </div>
      ))}
    </div>
  )
}
