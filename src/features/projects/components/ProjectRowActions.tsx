import { ArrowUpRight, Copy, Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { IconButton, iconButtonStyles } from '@/components/ui'
import type { Project } from '@/features/projects/types'
import { projectPreviewUrl } from '@/lib/env'

type ProjectRowActionsProps = {
  project: Project
  duplicating: boolean
  onDuplicate: () => void
  onDelete: () => void
}

export function ProjectRowActions({ project, duplicating, onDuplicate, onDelete }: ProjectRowActionsProps) {
  return (
    <div className="flex items-center">
      <Link
        to={`/projects/${project._id}`}
        aria-label={`Edit ${project.title}`}
        title="Edit"
        className={iconButtonStyles('ghost', true)}
      >
        <Pencil className="size-4" />
      </Link>
      <a
        href={projectPreviewUrl(project.slug)}
        target="_blank"
        rel="noreferrer"
        aria-label={`Preview ${project.title} on site (opens in a new tab)`}
        title={project.published ? 'Preview on site' : 'Drafts are hidden on the live site'}
        className={iconButtonStyles('ghost', true)}
      >
        <ArrowUpRight className="size-4" />
      </a>
      <IconButton
        small
        label={`Duplicate ${project.title}`}
        icon={<Copy className="size-4" />}
        loading={duplicating}
        onClick={onDuplicate}
      />
      <IconButton
        small
        variant="danger"
        label={`Delete ${project.title}`}
        icon={<Trash2 className="size-4" />}
        onClick={onDelete}
      />
    </div>
  )
}
