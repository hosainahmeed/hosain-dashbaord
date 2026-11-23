import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { Field, FormDrawer, ImageUpload, Input, Switch, Textarea, useToast } from '@/components/ui'
import { useCreateTestimonialMutation, useUpdateTestimonialMutation } from '@/features/testimonials/api'
import {
  QUOTE_MAX,
  TESTIMONIAL_FIELDS,
  testimonialSchema,
  testimonialToPayload,
  testimonialToValues,
  type TestimonialValues,
} from '@/features/testimonials/schemas'
import type { Testimonial } from '@/features/testimonials/types'
import { applyFieldErrors, getErrorMessage } from '@/lib/errors'

const FORM_ID = 'testimonial-form'

type TestimonialDrawerProps = { open: boolean; item: Testimonial | null; onClose: () => void }

export function TestimonialDrawer({ open, item, onClose }: TestimonialDrawerProps) {
  const toast = useToast()
  const [createTestimonial, createState] = useCreateTestimonialMutation()
  const [updateTestimonial, updateState] = useUpdateTestimonialMutation()
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm<TestimonialValues>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: testimonialToValues(item),
  })
  const quote = useWatch({ control, name: 'quote' })

  const onSubmit = handleSubmit(async (values) => {
    try {
      const payload = testimonialToPayload(values, !item)
      if (item) await updateTestimonial({ id: item._id, body: payload }).unwrap()
      else await createTestimonial(payload).unwrap()
      reset(values)
      toast.success(item ? 'Testimonial saved' : 'Testimonial added')
      onClose()
    } catch (error) {
      applyFieldErrors(error, setError, TESTIMONIAL_FIELDS)
      toast.error(getErrorMessage(error, 'Couldn’t save this testimonial.'))
    }
  })

  return (
    <FormDrawer
      open={open}
      onClose={onClose}
      title={item ? 'Edit testimonial' : 'Add testimonial'}
      formId={FORM_ID}
      saving={createState.isLoading || updateState.isLoading}
      dirty={isDirty}
    >
      <form id={FORM_ID} onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" error={errors.name?.message} className="sm:col-span-2">
            <Input {...register('name')} />
          </Field>
          <Field label="Role" optional error={errors.role?.message}>
            <Input placeholder="Product lead" {...register('role')} />
          </Field>
          <Field label="Company" optional error={errors.company?.message}>
            <Input {...register('company')} />
          </Field>
        </div>
        <Field label="Quote" counter={{ value: quote.length, max: QUOTE_MAX }} error={errors.quote?.message}>
          <Textarea rows={6} {...register('quote')} />
        </Field>
        <Field label="Photo" optional>
          <Controller
            control={control}
            name="avatar"
            render={({ field }) => (
              <ImageUpload value={field.value} onChange={field.onChange} folder="avatars" label="Photo" shape="round" />
            )}
          />
        </Field>
        <Field label="LinkedIn URL" optional error={errors.linkedinUrl?.message}>
          <Input type="url" inputMode="url" placeholder="https://linkedin.com/in/…" {...register('linkedinUrl')} />
        </Field>
        <Controller
          control={control}
          name="published"
          render={({ field }) => (
            <Switch
              checked={field.value}
              onCheckedChange={field.onChange}
              label="Published"
              description="Show this testimonial on your portfolio."
            />
          )}
        />
      </form>
    </FormDrawer>
  )
}
