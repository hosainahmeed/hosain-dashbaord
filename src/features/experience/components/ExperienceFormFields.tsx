import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { ChipsInput, Field, ImageUpload, Input, ListEditor, Select, Switch, Textarea } from '@/components/ui'
import type { ExperienceValues } from '@/features/experience/schemas'
import { EMPLOYMENT_TYPES } from '@/features/experience/types'

export function ExperienceFormFields() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ExperienceValues>()
  const current = useWatch({ control, name: 'current' })

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Company" error={errors.company?.message}>
          <Input {...register('company')} />
        </Field>
        <Field label="Role" error={errors.role?.message}>
          <Input placeholder="Senior mobile engineer" {...register('role')} />
        </Field>
        <Field label="Employment type" error={errors.employmentType?.message}>
          <Select options={EMPLOYMENT_TYPES} {...register('employmentType')} />
        </Field>
        <Field label="Location" optional error={errors.location?.message}>
          <Input placeholder="Remote" {...register('location')} />
        </Field>
        <Field label="Company website" optional error={errors.companyUrl?.message} className="sm:col-span-2">
          <Input type="url" inputMode="url" placeholder="https://" {...register('companyUrl')} />
        </Field>
      </div>

      <Field label="Logo" optional>
        <Controller
          control={control}
          name="logo"
          render={({ field }) => <ImageUpload value={field.value} onChange={field.onChange} folder="logos" label="Logo" />}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Start month" error={errors.startDate?.message}>
          <Input type="month" placeholder="YYYY-MM" {...register('startDate')} />
        </Field>
        <Field label="End month" error={current ? undefined : errors.endDate?.message}>
          <Input type="month" placeholder="YYYY-MM" disabled={current} {...register('endDate')} />
        </Field>
      </div>
      <Controller
        control={control}
        name="current"
        render={({ field }) => (
          <Switch checked={field.value} onCheckedChange={field.onChange} label="I currently work here" />
        )}
      />

      <Field label="Summary" optional error={errors.summary?.message}>
        <Textarea rows={3} {...register('summary')} />
      </Field>
      <Field label="Achievements">
        <Controller
          control={control}
          name="achievements"
          render={({ field }) => (
            <ListEditor
              multiline
              value={field.value}
              onChange={field.onChange}
              itemName="Achievement"
              addLabel="Add achievement"
            />
          )}
        />
      </Field>
      <Field label="Tech" helper="Press Enter or comma to add." error={errors.tech?.message}>
        <Controller
          control={control}
          name="tech"
          render={({ field }) => <ChipsInput value={field.value} onChange={field.onChange} onBlur={field.onBlur} />}
        />
      </Field>
      <Controller
        control={control}
        name="published"
        render={({ field }) => (
          <Switch
            checked={field.value}
            onCheckedChange={field.onChange}
            label="Published"
            description="Show this role on your portfolio."
          />
        )}
      />
    </div>
  )
}
