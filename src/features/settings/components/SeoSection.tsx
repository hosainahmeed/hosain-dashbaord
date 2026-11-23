import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { Card, ChipsInput, Field, ImageUpload, Input, Textarea } from '@/components/ui'
import { LinkPreviewCard } from '@/features/settings/components/LinkPreviewCard'
import { SEO_DESCRIPTION_MAX, SEO_TITLE_MAX, type SettingsValues } from '@/features/settings/schemas'

export function SeoSection() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<SettingsValues>()
  const [title, description, ogImage] = useWatch({
    control,
    name: ['seo.title', 'seo.description', 'seo.ogImage'],
  })

  return (
    <Card id="seo" title="SEO" description="How your portfolio appears in search results and when shared.">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
        <div className="flex flex-col gap-4">
          <Field label="Title" counter={{ value: title.length, max: SEO_TITLE_MAX }} error={errors.seo?.title?.message}>
            <Input {...register('seo.title')} />
          </Field>
          <Field
            label="Description"
            counter={{ value: description.length, max: SEO_DESCRIPTION_MAX }}
            error={errors.seo?.description?.message}
          >
            <Textarea rows={3} {...register('seo.description')} />
          </Field>
          <Field label="Keywords" helper="Press Enter or comma to add." error={errors.seo?.keywords?.message}>
            <Controller
              control={control}
              name="seo.keywords"
              render={({ field }) => (
                <ChipsInput value={field.value} onChange={field.onChange} onBlur={field.onBlur} placeholder="mobile developer" />
              )}
            />
          </Field>
          <Field label="Share image" helper="1200 × 630 px works best.">
            <Controller
              control={control}
              name="seo.ogImage"
              render={({ field }) => (
                <ImageUpload value={field.value} onChange={field.onChange} folder="og" label="Share image" shape="wide" />
              )}
            />
          </Field>
        </div>
        <LinkPreviewCard title={title} description={description} image={ogImage} />
      </div>
    </Card>
  )
}
