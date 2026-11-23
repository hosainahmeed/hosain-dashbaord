import { Controller, useFormContext } from 'react-hook-form'
import { Card, Field, ImageUpload, Input, ListEditor } from '@/components/ui'
import type { ProjectValues } from '@/features/projects/schemas'

const TEXT_FIELDS = [
  { name: 'appCategory', label: 'App category', placeholder: 'Productivity' },
  { name: 'developer', label: 'Developer', placeholder: 'Your name or studio' },
  { name: 'version', label: 'Version', placeholder: '2.4.1' },
  { name: 'versionDate', label: 'Version date', placeholder: 'Mar 2025' },
  { name: 'appSize', label: 'Size', placeholder: '48 MB' },
  { name: 'price', label: 'Price', placeholder: 'Free' },
] as const

export function AppDetailsSection() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProjectValues>()

  return (
    <Card id="app-details" title="App details" description="Shown as an app-store style panel for mobile projects.">
      <div className="flex flex-col gap-6">
        <Field label="App icon">
          <Controller
            control={control}
            name="appIcon"
            render={({ field }) => (
              <ImageUpload value={field.value} onChange={field.onChange} folder="projects" label="App icon" />
            )}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          {TEXT_FIELDS.map((item) => (
            <Field key={item.name} label={item.label} optional error={errors[item.name]?.message}>
              <Input placeholder={item.placeholder} {...register(item.name)} />
            </Field>
          ))}
        </div>
        <Field label="Compatibility" helper="One requirement per row, like “Requires iOS 15.0 or later”.">
          <Controller
            control={control}
            name="compatibility"
            render={({ field }) => (
              <ListEditor value={field.value} onChange={field.onChange} itemName="Requirement" addLabel="Add requirement" />
            )}
          />
        </Field>
        <Field label="What’s new" helper="Release notes for the latest version.">
          <Controller
            control={control}
            name="whatsNew"
            render={({ field }) => (
              <ListEditor value={field.value} onChange={field.onChange} itemName="Change" addLabel="Add change" />
            )}
          />
        </Field>
      </div>
    </Card>
  )
}
