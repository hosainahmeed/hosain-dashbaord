import { Link2, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button, Card, ConfirmDialog, EmptyState, ErrorState, PageHeader, SkeletonRows, useToast } from '@/components/ui'
import {
  useDeleteTrackedLinkMutation,
  useGetTrackedLinksQuery,
  useUpdateTrackedLinkMutation,
} from '@/features/links/api'
import { LinkCreatedModal } from '@/features/links/components/LinkCreatedModal'
import { LinkDrawer } from '@/features/links/components/LinkDrawer'
import { LINK_GRID, LinkRow } from '@/features/links/components/LinkRow'
import type { TrackedLink } from '@/features/links/types'
import { useCopyLink } from '@/features/links/use-copy-link'
import { getErrorMessage } from '@/lib/errors'
import { useDrawerState } from '@/lib/use-drawer-state'

export function LinksPage() {
  const toast = useToast()
  const copy = useCopyLink()
  const [params] = useSearchParams()
  const focusId = params.get('link')
  const { data, error, isLoading, isFetching, refetch } = useGetTrackedLinksQuery()
  const [updateLink] = useUpdateTrackedLinkMutation()
  const [deleteLink, { isLoading: deleting }] = useDeleteTrackedLinkMutation()
  const drawer = useDrawerState<TrackedLink>()
  const [created, setCreated] = useState<TrackedLink | null>(null)
  const [pendingDelete, setPendingDelete] = useState<TrackedLink | null>(null)

  useEffect(() => {
    if (focusId && data) document.getElementById(`link-${focusId}`)?.scrollIntoView({ block: 'center' })
  }, [focusId, data])

  const toggleActive = async (link: TrackedLink, active: boolean) => {
    try {
      await updateLink({ id: link._id, body: { active } }).unwrap()
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t update this link.'))
    }
  }

  const confirmDelete = async () => {
    if (!pendingDelete) return
    try {
      await deleteLink(pendingDelete._id).unwrap()
      toast.success('Link deleted')
      setPendingDelete(null)
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t delete this link.'))
    }
  }

  const addButton = (
    <Button variant="primary" icon={<Plus className="size-4" />} onClick={() => drawer.openWith(null)}>
      <span className="sr-only sm:not-sr-only">New link</span>
    </Button>
  )

  return (
    <>
      <PageHeader title="Tracked links" description="Personal links that tell you who opened them" actions={addButton} />
      {isLoading ? (
        <Card>
          <SkeletonRows rows={5} />
        </Card>
      ) : error ? (
        <Card>
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        </Card>
      ) : !data?.length ? (
        <Card>
          <EmptyState
            icon={<Link2 />}
            title="No tracked links yet"
            description="Create a link for a recruiter or client. When they open it, their visits show up under their name."
            action={
              <Button variant="primary" icon={<Plus className="size-4" />} onClick={() => drawer.openWith(null)}>
                New link
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="flex flex-col gap-2 xl:gap-0.5 xl:rounded-[20px] xl:bg-surface xl:p-3">
          <div
            aria-hidden="true"
            className={`hidden px-3 pt-1 pb-2 text-[12px] font-medium tracking-wide text-text-3 uppercase ${LINK_GRID}`}
          >
            <span>Person</span>
            <span>Opens on</span>
            <span className="text-right">Opens</span>
            <span className="text-right">Last opened</span>
            <span className="text-center">Active</span>
            <span />
          </div>
          <ul className="flex flex-col gap-2 xl:gap-0.5">
            {data.map((link) => (
              <li key={link._id}>
                <LinkRow
                  link={link}
                  highlighted={link._id === focusId}
                  onToggleActive={(active) => toggleActive(link, active)}
                  onCopy={() => copy(link.url)}
                  onEdit={() => drawer.openWith(link)}
                  onDelete={() => setPendingDelete(link)}
                />
              </li>
            ))}
          </ul>
        </div>
      )}

      <LinkDrawer key={drawer.key} open={drawer.open} item={drawer.item} onClose={drawer.close} onCreated={setCreated} />
      <LinkCreatedModal link={created} onCopy={copy} onClose={() => setCreated(null)} />
      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete this link?"
        description={
          pendingDelete &&
          `The link for “${pendingDelete.label}” will stop working. This can’t be undone.`
        }
        confirmLabel="Delete link"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  )
}
