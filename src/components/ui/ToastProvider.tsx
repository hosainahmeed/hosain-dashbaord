import { CircleAlert, CircleCheck, Info, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { ToastContext, type ToastApi, type ToastOptions, type ToastTone } from '@/components/ui/toast-context'
import { cn } from '@/lib/cn'

type ToastItem = { id: number; tone: ToastTone; message: string; action?: ToastOptions['action'] }

const ICONS = {
  success: <CircleCheck className="size-5 shrink-0 text-success" aria-hidden="true" />,
  error: <CircleAlert className="size-5 shrink-0 text-danger" aria-hidden="true" />,
  info: <Info className="size-5 shrink-0 text-accent" aria-hidden="true" />,
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const nextId = useRef(0)
  const regionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const region = regionRef.current
    if (!region?.showPopover) return
    if (region.matches(':popover-open')) region.hidePopover()
    if (toasts.length) region.showPopover()
  }, [toasts])

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const push = useCallback(
    (tone: ToastTone, message: string, options?: ToastOptions) => {
      nextId.current += 1
      const id = nextId.current
      setToasts((current) => [...current.slice(-3), { id, tone, message, action: options?.action }])
      window.setTimeout(() => dismiss(id), tone === 'error' || options?.action ? 6000 : 3500)
    },
    [dismiss],
  )

  const api = useMemo<ToastApi>(
    () => ({
      success: (message, options) => push('success', message, options),
      error: (message, options) => push('error', message, options),
      info: (message, options) => push('info', message, options),
    }),
    [push],
  )

  return (
    <ToastContext value={api}>
      {children}
      {createPortal(
        <div
          ref={regionRef}
          popover="manual"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 top-auto bottom-0 z-[100] m-0 flex h-auto w-full flex-col items-center gap-2 overflow-visible border-0 bg-transparent p-4 sm:items-end sm:p-6 [&:not(:popover-open)]:hidden"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              role={toast.tone === 'error' ? 'alert' : 'status'}
              className={cn(
                'toast-enter pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-[16px] bg-surface-hover py-2 pr-2 pl-4',
                'text-[14px] font-medium text-text shadow-[var(--shadow-overlay)]',
              )}
            >
              {ICONS[toast.tone]}
              <p className="min-w-0 flex-1 py-1.5 leading-5 [overflow-wrap:anywhere]">{toast.message}</p>
              {toast.action && (
                <button
                  type="button"
                  onClick={() => {
                    toast.action?.onAction()
                    dismiss(toast.id)
                  }}
                  className="flex min-h-9 shrink-0 items-center rounded-full px-3 text-[13px] font-semibold text-accent hover:bg-fill hover:text-accent-hover"
                >
                  {toast.action.label}
                </button>
              )}
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="flex size-9 shrink-0 items-center justify-center rounded-full text-text-3 hover:bg-fill hover:text-text"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>,
        document.body,
      )}
    </ToastContext>
  )
}
