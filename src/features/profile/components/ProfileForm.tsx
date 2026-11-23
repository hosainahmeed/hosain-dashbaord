import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, FormProvider, useForm, useWatch } from 'react-hook-form'
import {
  Card,
  Field,
  FileUpload,
  ImageUpload,
  Input,
  SaveBar,
  Textarea,
  UnsavedChangesDialog,
  useToast,
  useUnsavedChanges,
} from '@/components/ui'
import { useUpdateHeroMutation } from '@/features/profile/api'
import { ProfileDetailSections } from '@/features/profile/components/ProfileDetailSections'
import { HERO_FIELDS, heroSchema, heroToValues, type HeroValues } from '@/features/profile/schemas'
import type { Hero } from '@/features/profile/types'
import { applyFieldErrors, getErrorMessage } from '@/lib/errors'

const FORM_ID = 'profile-form'

export function ProfileForm({ hero }: { hero: Hero | null }) {
  const toast = useToast()
  const [updateHero, { isLoading }] = useUpdateHeroMutation()
  const form = useForm<HeroValues>({ resolver: zodResolver(heroSchema), defaultValues: heroToValues(hero) })
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = form
  const { blocker } = useUnsavedChanges(isDirty)
  const welcomeLength = useWatch({ control, name: 'welcomeMessage' }).length

  const onSubmit = handleSubmit(async (values) => {
    try {
      const saved = await updateHero(values).unwrap()
      reset(heroToValues(saved))
      toast.success('Profile saved')
    } catch (error) {
      applyFieldErrors(error, setError, HERO_FIELDS)
      toast.error(getErrorMessage(error, 'Couldn’t save your profile.'))
    }
  })

  return (
    <FormProvider {...form}>
      <form id={FORM_ID} onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <Card id="identity" title="Identity" description="Who you are, shown at the top of your portfolio.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" error={errors.name?.message}>
              <Input autoComplete="name" {...register('name')} />
            </Field>
            <Field label="Location" error={errors.location?.message}>
              <Input placeholder="Dhaka, Bangladesh" {...register('location')} />
            </Field>
            <Field label="Tagline" error={errors.tagline?.message} className="sm:col-span-2">
              <Input placeholder="Mobile & web engineer" {...register('tagline')} />
            </Field>
            <Field
              label="Availability status"
              helper="A short line, for example “Open to new projects”."
              error={errors.availabilityStatus?.message}
              className="sm:col-span-2"
            >
              <Input {...register('availabilityStatus')} />
            </Field>
            <Field
              label="Welcome message"
              counter={{ value: welcomeLength, max: 600 }}
              error={errors.welcomeMessage?.message}
              className="sm:col-span-2"
            >
              <Textarea rows={4} {...register('welcomeMessage')} />
            </Field>
          </div>
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card id="avatar" title="Avatar" description="Square image, at least 400 × 400 px.">
            <Controller
              control={control}
              name="avatarUrl"
              render={({ field }) => (
                <ImageUpload value={field.value} onChange={field.onChange} folder="avatars" label="Avatar" shape="round" />
              )}
            />
          </Card>
          <Card id="cv" title="CV" description="The PDF visitors download from your portfolio.">
            <Controller
              control={control}
              name="cvUrl"
              render={({ field }) => <FileUpload value={field.value} onChange={field.onChange} folder="cv" label="CV" />}
            />
          </Card>
        </div>

        <ProfileDetailSections />

        <SaveBar visible={isDirty} saving={isLoading} formId={FORM_ID} onDiscard={() => reset()} />
      </form>
      <UnsavedChangesDialog blocker={blocker} />
    </FormProvider>
  )
}
