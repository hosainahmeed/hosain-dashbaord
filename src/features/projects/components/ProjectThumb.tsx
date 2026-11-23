import { cn } from '@/lib/cn'

type ProjectThumbProps = { image?: string; title: string; color?: string; className?: string }

export function ProjectThumb({ image, title, color, className }: ProjectThumbProps) {
  return (
    <span
      className={cn('flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-[12px] bg-fill', className)}
      style={!image && color ? { backgroundColor: `${color}26` } : undefined}
    >
      {image ? (
        <img src={image} alt="" className="size-full object-cover" loading="lazy" />
      ) : (
        <span className="text-[15px] font-bold" style={{ color: color || undefined }} aria-hidden="true">
          {title.trim().charAt(0).toUpperCase() || '?'}
        </span>
      )}
    </span>
  )
}
