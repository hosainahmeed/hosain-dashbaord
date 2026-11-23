import { Copy } from 'lucide-react'
import { Button, Input, Modal } from '@/components/ui'
import type { TrackedLink } from '@/features/links/types'

type LinkCreatedModalProps = { link: TrackedLink | null; onCopy: (url: string) => void; onClose: () => void }

export function LinkCreatedModal({ link, onCopy, onClose }: LinkCreatedModalProps) {
  return (
    <Modal
      open={link !== null}
      onClose={onClose}
      title="Your link is ready"
      description={
        link && (
          <>
            Send this to {link.label}. You’ll get a notification when they open it and accept analytics on your site.
          </>
        )
      }
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Done
          </Button>
          <Button variant="primary" icon={<Copy className="size-4" />} onClick={() => link && onCopy(link.url)} autoFocus>
            Copy link
          </Button>
        </>
      }
    >
      <Input
        readOnly
        value={link?.url ?? ''}
        aria-label="Tracked link URL"
        onFocus={(event) => event.target.select()}
        className="font-mono text-[13px]"
      />
    </Modal>
  )
}
