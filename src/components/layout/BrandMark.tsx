import { cn } from '@/lib/cn'

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn('page-title text-[20px] leading-none text-text', className)}>
      Hosain <span className="text-accent">·</span> Admin
    </span>
  )
}
