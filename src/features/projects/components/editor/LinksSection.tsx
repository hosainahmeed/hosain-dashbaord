import { useFormContext } from 'react-hook-form'
import { Card, Field, Input } from '@/components/ui'
import type { ProjectValues } from '@/features/projects/schemas'

const LINKS = [
  { name: 'liveUrl', label: 'Live site', placeholder: 'https://example.com' },
  { name: 'githubUrl', label: 'GitHub', placeholder: 'https://github.com/…' },
  { name: 'appStoreUrl', label: 'App Store', placeholder: 'https://apps.apple.com/…' },
  { name: 'playStoreUrl', label: 'Google Play', placeholder: 'https://play.google.com/…' },
] as const

export function LinksSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProjectValues>()

  return (
    <Card id="links" title="Links">
      <div className="grid gap-4 sm:grid-cols-2">
        {LINKS.map((link) => (
          <Field key={link.name} label={link.label} optional error={errors[link.name]?.message}>
            <Input type="url" inputMode="url" placeholder={link.placeholder} {...register(link.name)} />
          </Field>
        ))}
      </div>
    </Card>
  )
}
