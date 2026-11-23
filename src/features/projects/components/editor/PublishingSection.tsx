import { Controller, useFormContext } from 'react-hook-form'
import { Card, Switch } from '@/components/ui'
import type { ProjectValues } from '@/features/projects/schemas'

export function PublishingSection() {
  const { control } = useFormContext<ProjectValues>()
  return (
    <Card id="publishing" title="Publishing">
      <div className="flex flex-col gap-4">
        <Controller
          control={control}
          name="published"
          render={({ field }) => (
            <Switch
              checked={field.value}
              onCheckedChange={field.onChange}
              label="Published"
              description="Visible on your public portfolio."
            />
          )}
        />
        <div className="h-px bg-divider" aria-hidden="true" />
        <Controller
          control={control}
          name="featured"
          render={({ field }) => (
            <Switch
              checked={field.value}
              onCheckedChange={field.onChange}
              label="Featured"
              description="Highlighted on the home page."
            />
          )}
        />
      </div>
    </Card>
  )
}
