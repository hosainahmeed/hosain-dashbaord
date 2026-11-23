import { ChevronLeft, ChevronRight } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'

type PaginationProps = {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null
  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-3">
      <IconButton
        variant="secondary"
        label="Previous page"
        icon={<ChevronLeft className="size-4" />}
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      />
      <span className="text-[13px] font-medium tabular-nums text-text-3" aria-current="page">
        Page {page} of {totalPages}
      </span>
      <IconButton
        variant="secondary"
        label="Next page"
        icon={<ChevronRight className="size-4" />}
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      />
    </nav>
  )
}
