import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { IconButton } from '@/components/ui/IconButton'
import { useDialog } from '@/components/ui/use-dialog'
import { cn } from '@/lib/cn'

type DrawerProps = {
  open: boolean
  onClose: () => void
  title: string
  description?: ReactNode
  footer?: ReactNode
  children: ReactNode
}

export function Drawer({ open, onClose, title, description, footer, children }: DrawerProps) {
  const dialog = useDialog(open, onClose)
  return (
    <dialog
      {...dialog}
      aria-label={title}
      className={cn(
        'overlay-dialog dialog-drawer fixed top-auto right-0 bottom-0 left-0 m-0 max-h-[92dvh] w-full max-w-none p-0',
        'rounded-t-[24px] bg-surface text-text shadow-[var(--shadow-overlay)]',
        'md:top-0 md:left-auto md:h-dvh md:max-h-dvh md:w-[min(560px,100vw)] md:rounded-t-none md:rounded-l-[24px]',
      )}
    >
      <div className="flex max-h-[inherit] flex-col md:h-full">
        <div className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-fill-hover md:hidden" aria-hidden="true" />
        <header className="flex shrink-0 items-start gap-3 px-5 pt-3 pb-4 sm:px-6 md:pt-6">
          <div className="min-w-0 flex-1">
            <h2 className="page-title text-[22px] leading-tight">{title}</h2>
            {description && <p className="mt-1 text-[14px] text-text-3">{description}</p>}
          </div>
          <IconButton label="Close" icon={<X className="size-5" />} onClick={onClose} className="-mr-2" />
        </header>
        <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-6">
          {children}
        </div>
        {footer && (
          <footer className="flex shrink-0 justify-end gap-2 bg-surface px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
            {footer}
          </footer>
        )}
      </div>
    </dialog>
  )
}
