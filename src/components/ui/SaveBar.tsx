import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

type SaveBarProps = {
  visible: boolean
  saving: boolean
  onDiscard: () => void
  formId: string
  message?: string
}

export function SaveBar({ visible, saving, onDiscard, formId, message = 'You have unsaved changes' }: SaveBarProps) {
  return (
    <div
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        'sticky bottom-0 z-20 -mx-4 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] transition-[opacity,transform] duration-200 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <div className="flex items-center gap-3 rounded-full bg-surface-hover py-2 pr-2 pl-5 shadow-[var(--shadow-overlay)]">
        <p className="min-w-0 flex-1 truncate text-[14px] font-medium text-text-2">{message}</p>
        <Button variant="ghost" onClick={onDiscard} disabled={saving}>
          Discard
        </Button>
        <Button variant="primary" type="submit" form={formId} loading={saving}>
          Save
        </Button>
      </div>
    </div>
  )
}
