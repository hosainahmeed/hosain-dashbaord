import type { UseFormReturn } from 'react-hook-form'
import { useToast } from '@/components/ui'
import { useCreateProjectMutation, useUpdateProjectMutation } from '@/features/projects/api'
import { PROJECT_FIELDS, projectToValues, valuesToPayload, type ProjectValues } from '@/features/projects/schemas'
import type { Project } from '@/features/projects/types'
import { applyFieldErrors, errorStatus, getErrorMessage } from '@/lib/errors'

export function useSaveProject(project: Project | null, form: UseFormReturn<ProjectValues>) {
  const toast = useToast()
  const [createProject, createState] = useCreateProjectMutation()
  const [updateProject, updateState] = useUpdateProjectMutation()

  const save = async (values: ProjectValues): Promise<Project | null> => {
    try {
      const payload = valuesToPayload(values, !project)
      const saved = project
        ? await updateProject({ id: project._id, body: payload }).unwrap()
        : await createProject(payload).unwrap()
      form.reset(projectToValues(saved))
      toast.success(project ? 'Project saved' : 'Project created')
      return saved
    } catch (error) {
      const mapped = applyFieldErrors(error, form.setError, PROJECT_FIELDS)
      if (!mapped && errorStatus(error) === 409) {
        form.setError('slug', { type: 'server', message: 'Another project already uses this slug.' })
      }
      toast.error(getErrorMessage(error, 'Couldn’t save the project.'))
      return null
    }
  }

  return { save, saving: createState.isLoading || updateState.isLoading }
}
