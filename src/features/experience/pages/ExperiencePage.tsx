import { BriefcaseBusiness, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  ErrorState,
  PageHeader,
  SkeletonRows,
  SortableList,
  useToast,
} from '@/components/ui'
import {
  useDeleteExperienceMutation,
  useGetExperienceQuery,
  useReorderExperienceMutation,
  useUpdateExperienceMutation,
} from '@/features/experience/api'
import { ExperienceDrawer } from '@/features/experience/components/ExperienceDrawer'
import { ExperienceRow } from '@/features/experience/components/ExperienceRow'
import type { Experience } from '@/features/experience/types'
import { getErrorMessage } from '@/lib/errors'
import { useDrawerState } from '@/lib/use-drawer-state'

export function ExperiencePage() {
  const toast = useToast()
  const { data, error, isLoading, isFetching, refetch } = useGetExperienceQuery()
  const [updateExperience] = useUpdateExperienceMutation()
  const [reorderExperience] = useReorderExperienceMutation()
  const [deleteExperience, { isLoading: deleting }] = useDeleteExperienceMutation()
  const drawer = useDrawerState<Experience>()
  const [pendingDelete, setPendingDelete] = useState<Experience | null>(null)
  const items = useMemo(() => [...(data ?? [])].sort((a, b) => a.order - b.order), [data])

  const togglePublished = async (item: Experience, published: boolean) => {
    try {
      await updateExperience({ id: item._id, body: { published } }).unwrap()
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t update this role.'))
    }
  }

  const reorder = async (next: Experience[]) => {
    try {
      await reorderExperience(next.map((item) => item._id)).unwrap()
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t save the new order.'))
    }
  }

  const confirmDelete = async () => {
    if (!pendingDelete) return
    try {
      await deleteExperience(pendingDelete._id).unwrap()
      toast.success('Experience deleted')
      setPendingDelete(null)
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t delete this role.'))
    }
  }

  const addButton = (
    <Button variant="primary" icon={<Plus className="size-4" />} onClick={() => drawer.openWith(null)}>
      <span className="sr-only sm:not-sr-only">Add experience</span>
    </Button>
  )

  return (
    <>
      <PageHeader title="Experience" description="Your work history, newest first" actions={addButton} />
      <Card className="px-3 py-2 sm:px-4 sm:py-3">
        {isLoading ? (
          <SkeletonRows rows={4} />
        ) : error ? (
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        ) : items.length === 0 ? (
          <EmptyState
            icon={<BriefcaseBusiness />}
            title="No experience yet"
            description="Add the roles you want visitors to see."
            action={addButton}
          />
        ) : (
          <SortableList
            items={items}
            getKey={(item) => item._id}
            getLabel={(item) => `${item.role} at ${item.company}`}
            onReorder={reorder}
            renderItem={(item, controls) => (
              <ExperienceRow
                item={item}
                controls={controls}
                onEdit={() => drawer.openWith(item)}
                onDelete={() => setPendingDelete(item)}
                onTogglePublished={(value) => togglePublished(item, value)}
              />
            )}
          />
        )}
      </Card>

      <ExperienceDrawer key={drawer.key} open={drawer.open} item={drawer.item} onClose={drawer.close} />
      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete this role?"
        description={pendingDelete && `“${pendingDelete.role}” at ${pendingDelete.company} will be removed. This can’t be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  )
}
