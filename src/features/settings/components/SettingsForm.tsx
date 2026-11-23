import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import {
  Card,
  ChipsInput,
  Field,
  Input,
  SaveBar,
  Switch,
  UnsavedChangesDialog,
  useToast,
  useUnsavedChanges,
} from '@/components/ui'
import { useUpdateSettingsMutation } from '@/features/settings/api'
import { AlertsSection } from '@/features/settings/components/AlertsSection'
import { ChatSection } from '@/features/settings/components/ChatSection'
import { SeoSection } from '@/features/settings/components/SeoSection'
import { SETTINGS_FIELDS, settingsSchema, settingsToValues, type SettingsValues } from '@/features/settings/schemas'
import type { Settings } from '@/features/settings/types'
import { applyFieldErrors, getErrorMessage } from '@/lib/errors'

const FORM_ID = 'settings-form'

export function SettingsForm({ settings }: { settings: Settings | null }) {
  const toast = useToast()
  const [updateSettings, { isLoading }] = useUpdateSettingsMutation()
  const form = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: settingsToValues(settings),
  })
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = form
  const { blocker } = useUnsavedChanges(isDirty)

  const onSubmit = handleSubmit(async (values) => {
    try {
      const saved = await updateSettings(values).unwrap()
      reset(settingsToValues(saved))
      toast.success('Settings saved')
    } catch (error) {
      applyFieldErrors(error, setError, SETTINGS_FIELDS)
      toast.error(getErrorMessage(error, 'Couldn’t save your settings.'))
    }
  })

  return (
    <FormProvider {...form}>
      <form id={FORM_ID} onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <SeoSection />

        <Card id="availability" title="Availability" description="Let visitors know whether you’re taking on work.">
          <div className="flex flex-col gap-5">
            <Controller
              control={control}
              name="availability.open"
              render={({ field }) => (
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  label="Open to work"
                  description="Shows an “Available” status on your portfolio."
                />
              )}
            />
            <Field label="Work types" helper="For example Full-time, Remote, Contract." error={errors.availability?.workTypes?.message}>
              <Controller
                control={control}
                name="availability.workTypes"
                render={({ field }) => (
                  <ChipsInput value={field.value} onChange={field.onChange} onBlur={field.onBlur} placeholder="Remote" />
                )}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-[200px_minmax(0,1fr)]">
              <Field label="Timezone" error={errors.availability?.timezone?.message}>
                <Input placeholder="GMT+6" {...register('availability.timezone')} />
              </Field>
              <Field label="Note" optional error={errors.availability?.note?.message}>
                <Input placeholder="Booking projects from March" {...register('availability.note')} />
              </Field>
            </div>
          </div>
        </Card>

        <Card id="contact" title="Contact" description="Where contact form messages are addressed.">
          <Field label="Contact email" error={errors.contactEmail?.message}>
            <Input type="email" inputMode="email" autoComplete="email" {...register('contactEmail')} />
          </Field>
        </Card>

        <ChatSection />

        <AlertsSection />

        <SaveBar visible={isDirty} saving={isLoading} formId={FORM_ID} onDiscard={() => reset()} />
      </form>
      <UnsavedChangesDialog blocker={blocker} />
    </FormProvider>
  )
}
