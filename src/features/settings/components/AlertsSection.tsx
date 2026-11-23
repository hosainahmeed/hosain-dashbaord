import { Controller, useFormContext } from 'react-hook-form'
import { Card, Field, Input, Switch } from '@/components/ui'
import type { SettingsValues } from '@/features/settings/schemas'

type AlertFlag = 'linkOpened' | 'cvDownloaded' | 'returningVisitor' | 'newMessage' | 'newChat'

const ALERTS: { name: AlertFlag; label: string; description: string }[] = [
  { name: 'linkOpened', label: 'Tracked link opened', description: 'Someone opens a link you sent them.' },
  { name: 'cvDownloaded', label: 'CV downloaded', description: 'A visitor downloads your CV.' },
  { name: 'returningVisitor', label: 'Returning visitor', description: 'Someone who viewed a project comes back.' },
  { name: 'newMessage', label: 'New message', description: 'Someone sends you a message through the contact form.' },
  { name: 'newChat', label: 'New chat message', description: 'A visitor sends a live chat message while you’re not in the dashboard.' },
]

export function AlertsSection() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<SettingsValues>()

  return (
    <Card id="alerts" title="Alerts" description="Choose which activity also sends you an email.">
      <div className="flex flex-col gap-5">
        <Field label="Send alerts to" error={errors.alerts?.emailTo?.message}>
          <Input type="email" inputMode="email" autoComplete="email" {...register('alerts.emailTo')} />
        </Field>
        <div className="flex flex-col gap-4">
          {ALERTS.map((alert) => (
            <Controller
              key={alert.name}
              control={control}
              name={`alerts.${alert.name}`}
              render={({ field }) => (
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  label={alert.label}
                  description={alert.description}
                />
              )}
            />
          ))}
        </div>
        <p className="text-[13px] leading-5 text-text-3">
          Notifications always appear in the dashboard. Emails are sent only when SMTP is configured on the server.
        </p>
      </div>
    </Card>
  )
}
