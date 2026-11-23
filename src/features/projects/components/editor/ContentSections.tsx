import { Controller, useFormContext } from 'react-hook-form'
import { Card, Field, KeyValueEditor, ListEditor, Textarea } from '@/components/ui'
import type { ProjectValues } from '@/features/projects/schemas'

export function ContentSections() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<ProjectValues>()

  return (
    <>
      <Card id="highlights" title="Highlights">
        <div className="flex flex-col gap-6">
          <Field label="Stats" helper="Short results, like “4.8” · “App Store rating”.">
            <Controller
              control={control}
              name="stats"
              render={({ field }) => (
                <KeyValueEditor
                  value={field.value}
                  onChange={field.onChange}
                  valuePlaceholder="4.8"
                  labelPlaceholder="App Store rating"
                  addLabel="Add stat"
                  errors={errors.stats?.map?.((item) => ({
                    value: item?.value?.message ?? item?.message,
                    label: item?.label?.message,
                  }))}
                />
              )}
            />
          </Field>
          <Field label="Features" helper="Use “Title — body” to show a bold title, or plain text.">
            <Controller
              control={control}
              name="features"
              render={({ field }) => (
                <ListEditor
                  multiline
                  value={field.value}
                  onChange={field.onChange}
                  itemName="Feature"
                  addLabel="Add feature"
                  placeholder="Offline mode — works without a connection"
                />
              )}
            />
          </Field>
        </div>
      </Card>

      <Card id="case-study" title="Case study">
        <div className="grid gap-4">
          <Field label="Challenge" optional error={errors.challenge?.message}>
            <Textarea rows={5} {...register('challenge')} />
          </Field>
          <Field label="Solution" optional error={errors.solution?.message}>
            <Textarea rows={5} {...register('solution')} />
          </Field>
        </div>
      </Card>
    </>
  )
}
