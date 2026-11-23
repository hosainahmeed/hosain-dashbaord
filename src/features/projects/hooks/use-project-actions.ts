import { useState } from 'react'
import { useToast } from '@/components/ui'
import {
  useCreateProjectMutation,
  useDeleteProjectMutation,
  useReorderProjectsMutation,
  useUpdateProjectMutation,
} from '@/features/projects/api'
import type { Project, ProjectInput } from '@/features/projects/types'
import { getErrorMessage } from '@/lib/errors'

function duplicateInput(project: Project): ProjectInput {
  const { _id, order, createdAt, updatedAt, slug, ...rest } = project
  return { ...rest, title: `${project.title} (copy)`, published: false, featured: false }
}

export function useProjectActions() {
  const toast = useToast()
  const [updateProject] = useUpdateProjectMutation()
  const [createProject] = useCreateProjectMutation()
  const [deleteProject, { isLoading: deleting }] = useDeleteProjectMutation()
  const [reorderProjects] = useReorderProjectsMutation()
  const [duplicatingId, setDuplicatingId] = useState<string | null>(null)

  const toggle = async (project: Project, field: 'published' | 'featured', value: boolean) => {
    try {
      await updateProject({ id: project._id, body: { [field]: value } }).unwrap()
    } catch (error) {
      toast.error(getErrorMessage(error, `Couldn’t update “${project.title}”.`))
    }
  }

  const duplicate = async (project: Project) => {
    setDuplicatingId(project._id)
    try {
      await createProject(duplicateInput(project)).unwrap()
      toast.success(`Duplicated “${project.title}” as a draft`)
    } catch (error) {
      toast.error(getErrorMessage(error, 'Couldn’t duplicate the project.'))
    } finally {
      setDuplicatingId(null)
    }
  }

  const remove = async (project: Project) => {
    try {
      await deleteProject(project._id).unwrap()
      toast.success(`Deleted “${project.title}”`)
      return true
    } catch (error) {
      toast.error(getErrorMessage(error, 'Couldn’t delete the project.'))
      return false
    }
  }

  const reorder = async (ids: string[]) => {
    try {
      await reorderProjects(ids).unwrap()
    } catch (error) {
      toast.error(getErrorMessage(error, 'Couldn’t save the new order.'))
    }
  }

  return { toggle, duplicate, remove, reorder, duplicatingId, deleting }
}
