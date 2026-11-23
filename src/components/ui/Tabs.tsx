import { rovingKeyHandler } from '@/components/ui/roving-keys'
import { cn } from '@/lib/cn'

type Tab<T extends string> = { value: T; label: string; count?: number }

type TabsProps<T extends string> = {
  tabs: readonly Tab<T>[]
  value: T
  onChange: (value: T) => void
  ariaLabel: string
  className?: string
}

export function Tabs<T extends string>({ tabs, value, onChange, ariaLabel, className }: TabsProps<T>) {
  const values = tabs.map((tab) => tab.value)
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={rovingKeyHandler(values, value, onChange)}
      className={cn('scrollbar-thin -mx-1 flex gap-1 overflow-x-auto px-1 py-1', className)}
    >
      {tabs.map((tab) => {
        const active = tab.value === value
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            data-roving
            onClick={() => onChange(tab.value)}
            className={cn(
              'inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold whitespace-nowrap transition-colors duration-150',
              active ? 'bg-fill-hover text-text' : 'text-text-3 hover:bg-fill hover:text-text',
            )}
          >
            {tab.label}
            {tab.count !== undefined && tab.count > 0 && (
              <span className="rounded-full bg-accent/15 px-1.5 text-[12px] leading-5 tabular-nums text-accent">
                {tab.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
