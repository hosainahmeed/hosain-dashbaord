import { X } from 'lucide-react'
import { SidebarContent } from '@/components/layout/SidebarContent'
import { IconButton } from '@/components/ui/IconButton'
import { useDialog } from '@/components/ui/use-dialog'

type MobileNavProps = { open: boolean; onClose: () => void }

export function MobileNav({ open, onClose }: MobileNavProps) {
  const dialog = useDialog(open, onClose)
  return (
    <dialog
      {...dialog}
      aria-label="Navigation"
      className="overlay-dialog dialog-nav fixed inset-y-0 left-0 m-0 h-dvh max-h-dvh w-[min(300px,86vw)] max-w-none rounded-r-[24px] bg-surface p-0 text-text shadow-[var(--shadow-overlay)] lg:hidden"
    >
      <SidebarContent
        onNavigate={onClose}
        header={<IconButton label="Close navigation" icon={<X className="size-5" />} onClick={onClose} className="-mr-3" />}
      />
    </dialog>
  )
}
