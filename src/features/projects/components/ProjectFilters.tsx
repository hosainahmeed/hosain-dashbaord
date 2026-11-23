import { Search } from 'lucide-react'
import { Input, SegmentedControl, Select } from '@/components/ui'
import { PROJECT_CATEGORIES } from '@/features/projects/types'

export type StatusFilter = 'all' | 'published' | 'draft'

const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'published', label: 'Published' },
  { value: 'draft', label: 'Drafts' },
] as const

type ProjectFiltersProps = {
  query: string
  status: StatusFilter
  category: string
  onQueryChange: (value: string) => void
  onStatusChange: (value: StatusFilter) => void
  onCategoryChange: (value: string) => void
}

export function ProjectFilters({
  query,
  status,
  category,
  onQueryChange,
  onStatusChange,
  onCategoryChange,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="lg:w-80">
        <Input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search projects"
          aria-label="Search projects"
          leading={<Search className="size-4" />}
        />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <SegmentedControl ariaLabel="Status" options={STATUS_OPTIONS} value={status} onChange={onStatusChange} />
        <div className="min-w-44">
          <Select
            aria-label="Category"
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            placeholder="All categories"
            options={PROJECT_CATEGORIES}
          />
        </div>
      </div>
    </div>
  )
}
