import { FolderKanban, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Button,
  Card,
  ConfirmDialog,
  EmptyState,
  ErrorState,
  LinkButton,
  PageHeader,
  SkeletonRows,
  SortableList,
} from '@/components/ui'
import { useGetProjectsQuery } from '@/features/projects/api'
import { ProjectFilters, type StatusFilter } from '@/features/projects/components/ProjectFilters'
import { PROJECT_GRID, ProjectRow } from '@/features/projects/components/ProjectRow'
import { useProjectActions } from '@/features/projects/hooks/use-project-actions'
import type { Project } from '@/features/projects/types'

const STATUSES: StatusFilter[] = ['all', 'published', 'draft']

export function ProjectsPage() {
  const { data, error, isLoading, isFetching, refetch } = useGetProjectsQuery()
  const [params, setParams] = useSearchParams()
  const [pendingDelete, setPendingDelete] = useState<Project | null>(null)
  const actions = useProjectActions()

  const query = params.get('q') ?? ''
  const statusParam = params.get('status') as StatusFilter | null
  const status: StatusFilter = statusParam && STATUSES.includes(statusParam) ? statusParam : 'all'
  const category = params.get('category') ?? ''
  const filtering = query.trim() !== '' || status !== 'all' || category !== ''

  const setParam = (key: string, value: string) => {
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value && value !== 'all') next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true },
    )
  }

  const projects = useMemo(() => [...(data ?? [])].sort((a, b) => a.order - b.order), [data])
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return projects.filter(
      (project) =>
        (status === 'all' || project.published === (status === 'published')) &&
        (!category || project.category === category) &&
        (!needle ||
          [project.title, project.slug, project.category, ...project.tags].some((value) =>
            value.toLowerCase().includes(needle),
          )),
    )
  }, [projects, query, status, category])

  const confirmDelete = async () => {
    if (!pendingDelete) return
    if (await actions.remove(pendingDelete)) setPendingDelete(null)
  }

  return (
    <>
      <PageHeader
        title="Projects"
        description={data ? `${data.filter((p) => p.published).length} published of ${data.length}` : undefined}
        actions={
          <LinkButton to="/projects/new" variant="primary" icon={<Plus className="size-4" />}>
            <span className="sr-only sm:not-sr-only">New project</span>
          </LinkButton>
        }
      />
      <div className="mb-4">
        <ProjectFilters
          query={query}
          status={status}
          category={category}
          onQueryChange={(value) => setParam('q', value)}
          onStatusChange={(value) => setParam('status', value)}
          onCategoryChange={(value) => setParam('category', value)}
        />
      </div>

      <Card className="px-3 py-2 sm:px-4 sm:py-3">
        {isLoading ? (
          <SkeletonRows rows={6} />
        ) : error ? (
          <ErrorState error={error} onRetry={refetch} retrying={isFetching} />
        ) : projects.length === 0 ? (
          <EmptyState
            icon={<FolderKanban />}
            title="No projects yet"
            description="Add your first case study. It stays a draft until you publish it."
            action={
              <LinkButton to="/projects/new" variant="primary" icon={<Plus className="size-4" />}>
                New project
              </LinkButton>
            }
          />
        ) : visible.length === 0 ? (
          <EmptyState
            title="No matching projects"
            description="Try a different search or clear the filters."
            action={<Button onClick={() => setParams({}, { replace: true })}>Clear filters</Button>}
          />
        ) : (
          <>
            <div
              aria-hidden="true"
              className={`hidden px-2 pt-1 pb-2 text-[12px] font-medium tracking-wide text-text-3 uppercase ${PROJECT_GRID}`}
            >
              <span />
              <span>Project</span>
              <span>Category</span>
              <span>Year</span>
              <span className="text-center">Published</span>
              <span className="text-center">Featured</span>
              <span />
            </div>
            <SortableList
              items={visible}
              disabled={filtering}
              getKey={(project) => project._id}
              getLabel={(project) => project.title}
              onReorder={(next) => actions.reorder(next.map((project) => project._id))}
              renderItem={(project, controls) => (
                <ProjectRow
                  project={project}
                  controls={controls}
                  duplicating={actions.duplicatingId === project._id}
                  onToggle={(field, value) => actions.toggle(project, field, value)}
                  onDuplicate={() => actions.duplicate(project)}
                  onDelete={() => setPendingDelete(project)}
                />
              )}
            />
            {filtering && (
              <p className="px-2 pt-3 pb-1 text-[13px] text-text-3">Clear search and filters to reorder projects.</p>
            )}
          </>
        )}
      </Card>

      <ConfirmDialog
        open={pendingDelete !== null}
        title="Delete this project?"
        description={
          pendingDelete && (
            <>
              “{pendingDelete.title}” will be removed from your portfolio. This can’t be undone.
            </>
          )
        }
        confirmLabel="Delete project"
        loading={actions.deleting}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  )
}
