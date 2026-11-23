import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { StatusChip, Switch } from '@/components/ui'
import { ProjectRowActions } from '@/features/projects/components/ProjectRowActions'
import { ProjectThumb } from '@/features/projects/components/ProjectThumb'
import type { Project } from '@/features/projects/types'

type ProjectRowProps = {
  project: Project
  controls: ReactNode
  duplicating: boolean
  onToggle: (field: 'published' | 'featured', value: boolean) => void
  onDuplicate: () => void
  onDelete: () => void
}

export const PROJECT_GRID =
  'xl:grid xl:grid-cols-[108px_minmax(0,1fr)_112px_56px_80px_80px_144px] xl:items-center xl:gap-3'

export function ProjectRow({ project, controls, duplicating, onToggle, onDuplicate, onDelete }: ProjectRowProps) {
  return (
    <div
      className={`flex flex-col gap-3 border-b border-divider px-1 py-3 transition-colors duration-150 xl:rounded-[14px] xl:px-2 xl:hover:bg-fill ${PROJECT_GRID}`}
    >
      <div className="hidden xl:block">{controls}</div>
      <div className="flex min-w-0 items-center gap-3">
        <ProjectThumb image={project.image} title={project.title} color={project.color} />
        <div className="min-w-0 flex-1">
          <Link
            to={`/projects/${project._id}`}
            className="block truncate text-[15px] font-semibold text-text hover:text-accent"
          >
            {project.title}
          </Link>
          <p className="truncate text-[13px] text-text-3">
            <span className="xl:hidden">
              {project.category} · {project.year} ·{' '}
            </span>
            /{project.slug}
          </p>
        </div>
        <span className="xl:hidden">
          <StatusChip tone={project.published ? 'success' : 'neutral'}>
            {project.published ? 'Published' : 'Draft'}
          </StatusChip>
        </span>
      </div>
      <span className="hidden truncate text-[14px] text-text-2 xl:block">{project.category}</span>
      <span className="hidden text-[14px] tabular-nums text-text-2 xl:block">{project.year}</span>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 xl:contents">
        <span className="flex items-center gap-1 xl:justify-center">
          <Switch
            checked={project.published}
            onCheckedChange={(value) => onToggle('published', value)}
            ariaLabel={`Published: ${project.title}`}
          />
          <span className="text-[13px] text-text-3 xl:hidden">Published</span>
        </span>
        <span className="flex items-center gap-1 xl:justify-center">
          <Switch
            checked={project.featured}
            onCheckedChange={(value) => onToggle('featured', value)}
            ariaLabel={`Featured: ${project.title}`}
          />
          <span className="text-[13px] text-text-3 xl:hidden">Featured</span>
        </span>
      </div>
      <div className="flex items-center justify-between xl:justify-end">
        <span className="xl:hidden">{controls}</span>
        <ProjectRowActions
          project={project}
          duplicating={duplicating}
          onDuplicate={onDuplicate}
          onDelete={onDelete}
        />
      </div>
    </div>
  )
}
