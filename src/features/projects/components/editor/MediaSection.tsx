import { Controller, useFormContext } from 'react-hook-form'
import { Card, Field, ImageUpload, MultiImageUpload } from '@/components/ui'
import type { ProjectValues } from '@/features/projects/schemas'

export function MediaSection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<ProjectValues>()

  return (
    <Card id="media" title="Media">
      <div className="flex flex-col gap-6">
        <Field label="Icon" helper="Square logo used in project lists.">
          <Controller
            control={control}
            name="image"
            render={({ field }) => (
              <ImageUpload value={field.value} onChange={field.onChange} folder="projects" label="Icon" />
            )}
          />
        </Field>
        <Field label="Banner image" helper="Wide cover shown at the top of the case study.">
          <Controller
            control={control}
            name="bannerImage"
            render={({ field }) => (
              <ImageUpload value={field.value} onChange={field.onChange} folder="projects" label="Banner" shape="wide" />
            )}
          />
        </Field>
        <Field label="Screenshots" helper="Shown in this order. Use the arrows to rearrange." error={errors.screenshots?.message}>
          <Controller
            control={control}
            name="screenshots"
            render={({ field }) => (
              <MultiImageUpload value={field.value} onChange={field.onChange} folder="projects" label="Screenshot" />
            )}
          />
        </Field>
      </div>
    </Card>
  )
}
