import { Download, Repeat, Search, UserCheck } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Button, Input, Select, ToggleChip } from '@/components/ui'
import type { useVisitorFilters } from '@/features/visitors/use-visitor-filters'
import type { VisitorFlag, VisitorSort } from '@/features/visitors/types'

type Option = { value: string; label: string }

type VisitorFiltersProps = {
  filters: ReturnType<typeof useVisitorFilters>
  countries: Option[]
  sources: Option[]
}

const SORT_OPTIONS: { value: VisitorSort; label: string }[] = [
  { value: 'lastSeen', label: 'Last seen' },
  { value: 'pageViews', label: 'Most pages viewed' },
  { value: 'duration', label: 'Most time on site' },
]

const FLAG_CHIPS: { flag: VisitorFlag; label: string; icon?: ReactNode }[] = [
  { flag: 'online', label: 'Online', icon: <span className="size-2 rounded-full bg-success" aria-hidden="true" /> },
  { flag: 'identified', label: 'Identified', icon: <UserCheck aria-hidden="true" /> },
  { flag: 'returning', label: 'Returning', icon: <Repeat aria-hidden="true" /> },
  { flag: 'cv', label: 'Downloaded CV', icon: <Download aria-hidden="true" /> },
]

export function VisitorFilters({ filters, countries, sources }: VisitorFiltersProps) {
  const [draft, setDraft] = useState(filters.q)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const pending = timer
    return () => window.clearTimeout(pending.current)
  }, [])

  const onSearch = (value: string) => {
    setDraft(value)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => filters.setQuery(value), 300)
  }

  const clear = () => {
    window.clearTimeout(timer.current)
    setDraft('')
    filters.clear()
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_180px_180px_200px]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Input
            type="search"
            value={draft}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search name, company, network, city"
            aria-label="Search visitors"
            leading={<Search className="size-4" />}
          />
        </div>
        <Select
          aria-label="Country"
          value={filters.country}
          onChange={(event) => filters.setCountry(event.target.value)}
          placeholder="All countries"
          options={countries}
        />
        <Select
          aria-label="Source"
          value={filters.source}
          onChange={(event) => filters.setSource(event.target.value)}
          placeholder="All sources"
          options={sources}
        />
        <div className="sm:col-span-2 lg:col-span-1">
          <Select
            aria-label="Sort by"
            value={filters.sort}
            onChange={(event) => filters.setSort(event.target.value as VisitorSort)}
            options={SORT_OPTIONS}
          />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Show only">
        {FLAG_CHIPS.map(({ flag, label, icon }) => (
          <ToggleChip
            key={flag}
            pressed={filters.flags[flag]}
            onPressedChange={(value) => filters.setFlag(flag, value)}
            icon={icon}
          >
            {label}
          </ToggleChip>
        ))}
        {filters.filtering && (
          <Button variant="ghost" onClick={clear}>
            Clear filters
          </Button>
        )}
      </div>
    </div>
  )
}
