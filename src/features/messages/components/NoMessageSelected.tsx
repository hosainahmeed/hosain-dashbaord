import { Mail } from 'lucide-react'
import { EmptyState } from '@/components/ui'

export function NoMessageSelected() {
  return (
    <div className="rounded-[20px] bg-surface">
      <EmptyState
        icon={<Mail />}
        title="Select a message"
        description="Choose a message from the list to read it here."
        className="py-24"
      />
    </div>
  )
}
