import { cn } from '@/lib/cn'

type CountryCodeProps = { code: string | null | undefined; name?: string | null; className?: string }

export function CountryCode({ code, name, className }: CountryCodeProps) {
  if (!code) return null
  return (
    <span
      title={name ?? undefined}
      className={cn(
        'inline-flex h-5 shrink-0 items-center rounded-full bg-fill-hover px-1.5 text-[11px] font-semibold tracking-wide text-text-2 uppercase tabular-nums',
        className,
      )}
    >
      {code}
      {name && <span className="sr-only"> ({name})</span>}
    </span>
  )
}
