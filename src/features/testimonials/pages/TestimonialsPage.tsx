import { MessageSquareQuote, Plus } from 'lucide-react'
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
  useDeleteTestimonialMutation,
  useGetTestimonialsQuery,
  useReorderTestimonialsMutation,
  useUpdateTestimonialMutation,
} from '@/features/testimonials/api'
import { TestimonialDrawer } from '@/features/testimonials/components/TestimonialDrawer'
import { TestimonialRow } from '@/features/testimonials/components/TestimonialRow'
import type { Testimonial } from '@/features/testimonials/types'
import { getErrorMessage } from '@/lib/errors'
import { useDrawerState } from '@/lib/use-drawer-state'

export function TestimonialsPage() {
  const toast = useToast()
  const { data, error, isLoading, isFetching, refetch } = useGetTestimonialsQuery()
  const [updateTestimonial] = useUpdateTestimonialMutation()
  const [reorderTestimonials] = useReorderTestimonialsMutation()
  const [deleteTestimonial, { isLoading: deleting }] = useDeleteTestimonialMutation()
  const drawer = useDrawerState<Testimonial>()
  const [pendingDelete, setPendingDelete] = useState<Testimonial | null>(null)
  const items = useMemo(() => [...(data ?? [])].sort((a, b) => a.order - b.order), [data])

  const togglePublished = async (item: Testimonial, published: boolean) => {
    try {
      await updateTestimonial({ id: item._id, body: { published } }).unwrap()
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t update this testimonial.'))
    }
  }

  const reorder = async (next: Testimonial[]) => {
    try {
      await reorderTestimonials(next.map((item) => item._id)).unwrap()
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t save the new order.'))
    }
  }

  const confirmDelete = async () => {
    if (!pendingDelete) return
    try {
      await deleteTestimonial(pendingDelete._id).unwrap()
      toast.success('Testimonial deleted')
      setPendingDelete(null)
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t delete this testimonial.'))
    }
  }

  const addButton = (
    <Button variant="primary" icon={<Plus className="size-4" />} onClick={() => drawer.openWith(null)}>
      <span className="sr-only sm:not-sr-only">Add testimonial</span>
    </Button>
  )

  return (
    <>
      <PageHeader title="Testimonials" description="Kind words from people you’ve worked with" actions={addButton} />
      <Card className="px-3 py-2 sm:px-4 sm:py-3">
        {isLoading ? (
          <SkeletonRows rows={4} />
        ) : error ? (
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        ) : items.length === 0 ? (
          <EmptyState
            icon={<MessageSquareQuote />}
            title="No testimonials yet"
            description="Add a quote from a client or teammate."
            action={addButton}
          />
        ) : (
          <SortableList
            items={items}
            getKey={(item) => item._id}
            getLabel={(item) => `testimonial from ${item.name}`}
            onReorder={reorder}
            renderItem={(item, controls) => (
              <TestimonialRow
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

      <TestimonialDrawer key={drawer.key} open={drawer.open} item={drawer.item} onClose={drawer.close} />
      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete this testimonial?"
        description={pendingDelete && `The quote from ${pendingDelete.name} will be removed. This can’t be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  )
}
