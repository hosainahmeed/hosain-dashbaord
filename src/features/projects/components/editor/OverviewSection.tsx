import { useFormContext } from 'react-hook-form'
import { Card, Field, Textarea } from '@/components/ui'
import type { ProjectValues } from '@/features/projects/schemas'

export function OverviewSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProjectValues>()

  return (
    <Card id="overview" title="Overview">
      <Field
        label="Full description"
        helper="Separate paragraphs with a blank line. Each paragraph is shown as its own block."
        error={errors.fullDesc?.message}
      >
        <Textarea rows={8} {...register('fullDesc')} />
      </Field>
    </Card>
  )
}
