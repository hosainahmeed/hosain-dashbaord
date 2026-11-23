import type { ReactNode } from 'react'
import { useDialog } from '@/components/ui/use-dialog'

type ModalProps = {
  open: boolean
  onClose: () => void
  title: string
  description?: ReactNode
  footer?: ReactNode
  children?: ReactNode
  role?: 'dialog' | 'alertdialog'
}

export function Modal({ open, onClose, title, description, footer, children, role = 'dialog' }: ModalProps) {
  const dialog = useDialog(open, onClose)
  return (
    <dialog
      {...dialog}
      role={role}
      aria-label={title}
      className="overlay-dialog dialog-modal m-auto w-[min(440px,calc(100vw-32px))] max-w-none rounded-[24px] bg-surface p-0 text-text shadow-[var(--shadow-overlay)]"
    >
      <div className="flex flex-col gap-5 p-6">
        <div>
          <h2 className="text-[18px] font-semibold tracking-[-0.01em]">{title}</h2>
          {description && <div className="mt-2 text-[14px] leading-6 text-text-2">{description}</div>}
        </div>
        {children}
        {footer && <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">{footer}</div>}
      </div>
    </dialog>
  )
}
