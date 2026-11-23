import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { Card, ChipsInput, Field, Input, Select } from '@/components/ui'
import { ColorField } from '@/features/projects/components/editor/ColorField'
import type { ProjectValues } from '@/features/projects/schemas'
import { PROJECT_CATEGORIES } from '@/features/projects/types'
import { slugify } from '@/lib/slug'

type BasicsSectionProps = { slugLocked: boolean; onSlugEdited: () => void }

export function BasicsSection({ slugLocked, onSlugEdited }: BasicsSectionProps) {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<ProjectValues>()
  const [desc, slug] = useWatch({ control, name: ['desc', 'slug'] })

  return (
    <Card id="basics" title="Basics">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Title" error={errors.title?.message} className="sm:col-span-2">
          <Input
            {...register('title', {
              onChange: (event: { target: { value: string } }) => {
                if (!slugLocked) setValue('slug', slugify(event.target.value), { shouldDirty: true })
              },
            })}
          />
        </Field>
        <Field
          label="Slug"
          helper={
            <>
              <span className="text-text-2">/projects/{slug || '…'}</span>
              {' · '}
              {slugLocked ? 'Changing it breaks existing links.' : 'Generated from the title until you edit it.'}
            </>
          }
          error={errors.slug?.message}
          className="sm:col-span-2"
        >
          <Input
            spellCheck={false}
            autoCapitalize="none"
            {...register('slug', { onChange: onSlugEdited })}
          />
        </Field>
        <Field label="Category" error={errors.category?.message}>
          <Select options={PROJECT_CATEGORIES} {...register('category')} />
        </Field>
        <Field label="Year" error={errors.year?.message}>
          <Input inputMode="numeric" placeholder="2025" {...register('year')} />
        </Field>
        <ColorField />
        <Field label="Duration" optional error={errors.duration?.message}>
          <Input placeholder="3 months" {...register('duration')} />
        </Field>
        <Field
          label="One-line summary"
          counter={{ value: desc.length, max: 200 }}
          error={errors.desc?.message}
          className="sm:col-span-2"
        >
          <Input {...register('desc')} />
        </Field>
        <Field label="Client" optional error={errors.client?.message}>
          <Input {...register('client')} />
        </Field>
        <Field label="Your role" optional error={errors.role?.message}>
          <Input placeholder="Lead mobile engineer" {...register('role')} />
        </Field>
        <Field label="Tags" helper="Press Enter or comma to add." error={errors.tags?.message} className="sm:col-span-2">
          <Controller
            control={control}
            name="tags"
            render={({ field }) => (
              <ChipsInput value={field.value} onChange={field.onChange} onBlur={field.onBlur} placeholder="React Native" />
            )}
          />
        </Field>
      </div>
    </Card>
  )
}
