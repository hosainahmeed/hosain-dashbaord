import { Plus, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  ErrorState,
  IconButton,
  PageHeader,
  SkeletonRows,
  SortableList,
  useToast,
} from '@/components/ui'
import {
  useDeleteSkillMutation,
  useGetSkillsQuery,
  useReorderSkillsMutation,
  useUpdateSkillMutation,
} from '@/features/skills/api'
import { SkillDrawer } from '@/features/skills/components/SkillDrawer'
import { SkillRow } from '@/features/skills/components/SkillRow'
import { SKILL_CATEGORIES, type Skill, type SkillCategory } from '@/features/skills/types'
import { getErrorMessage } from '@/lib/errors'
import { useDrawerState } from '@/lib/use-drawer-state'

export function SkillsPage() {
  const toast = useToast()
  const { data, error, isLoading, isFetching, refetch } = useGetSkillsQuery()
  const [updateSkill] = useUpdateSkillMutation()
  const [reorderSkills] = useReorderSkillsMutation()
  const [deleteSkill, { isLoading: deleting }] = useDeleteSkillMutation()
  const drawer = useDrawerState<Skill>()
  const [newCategory, setNewCategory] = useState<SkillCategory>('Frontend')
  const [pendingDelete, setPendingDelete] = useState<Skill | null>(null)

  const groups = useMemo(() => {
    const sorted = [...(data ?? [])].sort((a, b) => a.order - b.order)
    return SKILL_CATEGORIES.map((category) => ({
      category,
      items: sorted.filter((skill) => skill.category === category),
    }))
  }, [data])

  const openNew = (category: SkillCategory) => {
    setNewCategory(category)
    drawer.openWith(null)
  }

  const togglePublished = async (item: Skill, published: boolean) => {
    try {
      await updateSkill({ id: item._id, body: { published } }).unwrap()
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t update this skill.'))
    }
  }

  const reorderGroup = async (category: SkillCategory, next: Skill[]) => {
    const ids = groups.flatMap((group) => (group.category === category ? next : group.items).map((item) => item._id))
    try {
      await reorderSkills(ids).unwrap()
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t save the new order.'))
    }
  }

  const confirmDelete = async () => {
    if (!pendingDelete) return
    try {
      await deleteSkill(pendingDelete._id).unwrap()
      toast.success('Skill deleted')
      setPendingDelete(null)
    } catch (cause) {
      toast.error(getErrorMessage(cause, 'Couldn’t delete this skill.'))
    }
  }

  const addButton = (
    <Button variant="primary" icon={<Plus className="size-4" />} onClick={() => openNew('Frontend')}>
      <span className="sr-only sm:not-sr-only">Add skill</span>
    </Button>
  )

  return (
    <>
      <PageHeader title="Skills" description="Grouped by category, in display order" actions={addButton} />
      {isLoading ? (
        <Card>
          <SkeletonRows rows={6} />
        </Card>
      ) : error ? (
        <Card>
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        </Card>
      ) : !data?.length ? (
        <Card>
          <EmptyState
            icon={<Sparkles />}
            title="No skills yet"
            description="Add the tools and technologies you work with."
            action={addButton}
          />
        </Card>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {groups.map((group) => (
            <Card
              key={group.category}
              title={group.category}
              description={`${group.items.length} ${group.items.length === 1 ? 'skill' : 'skills'}`}
              className="px-3 sm:px-4"
              actions={
                <IconButton
                  variant="secondary"
                  label={`Add ${group.category} skill`}
                  icon={<Plus className="size-4" />}
                  onClick={() => openNew(group.category)}
                />
              }
            >
              {group.items.length ? (
                <SortableList
                  items={group.items}
                  getKey={(item) => item._id}
                  getLabel={(item) => item.name}
                  onReorder={(next) => reorderGroup(group.category, next)}
                  renderItem={(item, controls) => (
                    <SkillRow
                      item={item}
                      controls={controls}
                      onEdit={() => drawer.openWith(item)}
                      onDelete={() => setPendingDelete(item)}
                      onTogglePublished={(value) => togglePublished(item, value)}
                    />
                  )}
                />
              ) : (
                <p className="px-2 pb-2 text-[14px] text-text-3">Nothing here yet.</p>
              )}
            </Card>
          ))}
        </div>
      )}

      <SkillDrawer
        key={drawer.key}
        open={drawer.open}
        item={drawer.item}
        defaultCategory={newCategory}
        onClose={drawer.close}
      />
      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete this skill?"
        description={pendingDelete && `“${pendingDelete.name}” will be removed. This can’t be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  )
}
