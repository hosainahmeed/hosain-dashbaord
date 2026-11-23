import { RotateCw } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { getErrorMessage } from '@/lib/errors'
import { cn } from '@/lib/cn'

type ErrorStateProps = {
  error?: unknown
  title?: string
  onRetry?: () => void
  retrying?: boolean
  className?: string
}

export function ErrorState({ error, title = 'Couldn’t load this', onRetry, retrying, className }: ErrorStateProps) {
  return (
    <div role="alert" className={cn('flex flex-col items-center px-6 py-14 text-center', className)}>
      <h3 className="text-[17px] font-semibold text-text">{title}</h3>
      <p className="mt-1.5 max-w-sm text-[14px] leading-6 text-text-3">{getErrorMessage(error)}</p>
      {onRetry && (
        <Button className="mt-5" icon={<RotateCw className="size-4" />} onClick={onRetry} loading={retrying}>
          Try again
        </Button>
      )}
    </div>
  )
}
