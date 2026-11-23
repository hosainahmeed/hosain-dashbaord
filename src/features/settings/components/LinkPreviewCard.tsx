import { ImageIcon } from 'lucide-react'
import { SITE_URL } from '@/lib/env'

type LinkPreviewCardProps = { title: string; description: string; image?: string }

const hostname = (() => {
  try {
    return new URL(SITE_URL).hostname
  } catch {
    return SITE_URL
  }
})()

export function LinkPreviewCard({ title, description, image }: LinkPreviewCardProps) {
  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="text-[13px] font-medium text-text-2">Link preview</figcaption>
      <div className="max-w-md overflow-hidden rounded-[16px] bg-bg" aria-label="How your link looks when shared">
        <div className="flex aspect-[1.91/1] items-center justify-center bg-fill">
          {image ? (
            <img src={image} alt="" className="size-full object-cover" />
          ) : (
            <ImageIcon className="size-6 text-text-3" aria-hidden="true" />
          )}
        </div>
        <div className="flex flex-col gap-1 px-4 py-3">
          <span className="text-[12px] text-text-3 uppercase">{hostname}</span>
          <span className="line-clamp-2 text-[15px] leading-5 font-semibold text-text">
            {title || 'Your site title'}
          </span>
          <span className="line-clamp-2 text-[13px] leading-5 text-text-3">
            {description || 'Your site description appears here.'}
          </span>
        </div>
      </div>
    </figure>
  )
}
