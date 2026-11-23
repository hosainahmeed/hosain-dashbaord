import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Field, FormDrawer, Input, Select, Textarea, useToast } from '@/components/ui'
import { useCreateTrackedLinkMutation, useUpdateTrackedLinkMutation } from '@/features/links/api'
import {
  CUSTOM_TARGET,
  LINK_FIELDS,
  linkSchema,
  linkToPayload,
  linkToValues,
  type LinkValues,
} from '@/features/links/schemas'
import type { TrackedLink } from '@/features/links/types'
import { useGetProjectsQuery } from '@/features/projects/api'
import { applyFieldErrors, getErrorMessage } from '@/lib/errors'

const FORM_ID = 'tracked-link-form'

type LinkDrawerProps = {
  open: boolean
  item: TrackedLink | null
  onClose: () => void
  onCreated: (link: TrackedLink) => void
}

export function LinkDrawer({ open, item, onClose, onCreated }: LinkDrawerProps) {
  const toast = useToast()
  const { data: projects } = useGetProjectsQuery()
  const [createLink, createState] = useCreateTrackedLinkMutation()
  const [updateLink, updateState] = useUpdateTrackedLinkMutation()
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm<LinkValues>({ resolver: zodResolver(linkSchema), defaultValues: linkToValues(item) })
  const target = useWatch({ control, name: 'target' })

  const targetOptions = useMemo(() => {
    const options = [
      { value: '/', label: 'Home' },
      { value: '/projects', label: 'All projects' },
      ...(projects ?? [])
        .filter((project) => project.published)
        .map((project) => ({ value: `/projects/${project.slug}`, label: `Project: ${project.title}` })),
    ]
    if (target !== CUSTOM_TARGET && !options.some((option) => option.value === target)) {
      options.push({ value: target, label: target })
    }
    return [...options, { value: CUSTOM_TARGET, label: 'Custom path…' }]
  }, [projects, target])

  const onSubmit = handleSubmit(async (values) => {
    try {
      const payload = linkToPayload(values, !item)
      if (item) {
        await updateLink({ id: item._id, body: payload }).unwrap()
        toast.success('Link saved')
      } else {
        onCreated(await createLink(payload).unwrap())
      }
      reset(values)
      onClose()
    } catch (error) {
      applyFieldErrors(error, setError, LINK_FIELDS)
      toast.error(getErrorMessage(error, 'Couldn’t save this link.'))
    }
  })

  return (
    <FormDrawer
      open={open}
      onClose={onClose}
      title={item ? 'Edit tracked link' : 'New tracked link'}
      description="Send it to one person. When they open it, you’ll know it was them."
      formId={FORM_ID}
      saving={createState.isLoading || updateState.isLoading}
      dirty={isDirty}
      submitLabel={item ? 'Save' : 'Create link'}
    >
      <form id={FORM_ID} onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        <Field label="Person’s name" error={errors.label?.message}>
          <Input placeholder="Jane Doe" autoComplete="off" {...register('label')} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Company" optional error={errors.company?.message}>
            <Input placeholder="Acme" autoComplete="off" {...register('company')} />
          </Field>
          <Field label="Email" optional error={errors.email?.message}>
            <Input type="email" inputMode="email" autoComplete="off" {...register('email')} />
          </Field>
        </div>
        <Field label="Opens on" helper="The page they land on.">
          <Select options={targetOptions} {...register('target')} />
        </Field>
        {target === CUSTOM_TARGET && (
          <Field label="Custom path" error={errors.customPath?.message}>
            <Input placeholder="/projects/my-app" autoComplete="off" {...register('customPath')} />
          </Field>
        )}
        <Field label="Note" optional helper="Only you can see this." error={errors.note?.message}>
          <Textarea rows={3} placeholder="Applied for the senior mobile role" {...register('note')} />
        </Field>
      </form>
    </FormDrawer>
  )
}
