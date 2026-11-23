import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'
import { FormDrawer, useToast } from '@/components/ui'
import { useCreateExperienceMutation, useUpdateExperienceMutation } from '@/features/experience/api'
import { ExperienceFormFields } from '@/features/experience/components/ExperienceFormFields'
import {
  EXPERIENCE_FIELDS,
  experienceSchema,
  experienceToPayload,
  experienceToValues,
  type ExperienceValues,
} from '@/features/experience/schemas'
import type { Experience } from '@/features/experience/types'
import { applyFieldErrors, getErrorMessage } from '@/lib/errors'

const FORM_ID = 'experience-form'

type ExperienceDrawerProps = { open: boolean; item: Experience | null; onClose: () => void }

export function ExperienceDrawer({ open, item, onClose }: ExperienceDrawerProps) {
  const toast = useToast()
  const [createExperience, createState] = useCreateExperienceMutation()
  const [updateExperience, updateState] = useUpdateExperienceMutation()
  const form = useForm<ExperienceValues>({
    resolver: zodResolver(experienceSchema),
    defaultValues: experienceToValues(item),
  })
  const saving = createState.isLoading || updateState.isLoading

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      const payload = experienceToPayload(values, !item)
      if (item) await updateExperience({ id: item._id, body: payload }).unwrap()
      else await createExperience(payload).unwrap()
      form.reset(values)
      toast.success(item ? 'Experience saved' : 'Experience added')
      onClose()
    } catch (error) {
      applyFieldErrors(error, form.setError, EXPERIENCE_FIELDS)
      toast.error(getErrorMessage(error, 'Couldn’t save this role.'))
    }
  })

  return (
    <FormDrawer
      open={open}
      onClose={onClose}
      title={item ? 'Edit experience' : 'Add experience'}
      formId={FORM_ID}
      saving={saving}
      dirty={form.formState.isDirty}
    >
      <FormProvider {...form}>
        <form id={FORM_ID} onSubmit={onSubmit} noValidate>
          <ExperienceFormFields />
        </form>
      </FormProvider>
    </FormDrawer>
  )
}
