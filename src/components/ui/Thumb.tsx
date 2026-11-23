import { cn } from '@/lib/cn'

type ThumbProps = { src?: string; name: string; round?: boolean; contain?: boolean; className?: string }

export function Thumb({ src, name, round, contain, className }: ThumbProps) {
  return (
    <span
      className={cn(
        'flex size-11 shrink-0 items-center justify-center overflow-hidden bg-fill',
        round ? 'rounded-full' : 'rounded-[12px]',
        className,
      )}
    >
      {src ? (
        <img src={src} alt="" loading="lazy" className={cn('size-full', contain ? 'object-contain p-2' : 'object-cover')} />
      ) : (
        <span className="text-[15px] font-semibold text-text-2" aria-hidden="true">
          {name.trim().charAt(0).toUpperCase() || '?'}
        </span>
      )}
    </span>
  )
}
