import { Controller, useFormContext } from 'react-hook-form'
import { Card, ChipsInput, Field, Input } from '@/components/ui'
import type { HeroValues } from '@/features/profile/schemas'

export function ProfileDetailSections() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<HeroValues>()

  return (
    <>
      <Card id="stats" title="Stats" description="Short values shown under your intro, like “25+”.">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Projects" error={errors.stats?.projectsCount?.message}>
            <Input placeholder="25+" {...register('stats.projectsCount')} />
          </Field>
          <Field label="Years of experience" error={errors.stats?.yearsExperience?.message}>
            <Input placeholder="5+" {...register('stats.yearsExperience')} />
          </Field>
          <Field label="Clients" error={errors.stats?.clientsCount?.message}>
            <Input placeholder="15+" {...register('stats.clientsCount')} />
          </Field>
        </div>
      </Card>

      <Card id="social" title="Social links">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="GitHub URL" error={errors.socialLinks?.githubUrl?.message}>
            <Input type="url" inputMode="url" placeholder="https://github.com/…" {...register('socialLinks.githubUrl')} />
          </Field>
          <Field label="GitHub username" error={errors.socialLinks?.githubUsername?.message}>
            <Input autoCapitalize="none" {...register('socialLinks.githubUsername')} />
          </Field>
          <Field label="LinkedIn URL" error={errors.socialLinks?.linkedinUrl?.message}>
            <Input
              type="url"
              inputMode="url"
              placeholder="https://linkedin.com/in/…"
              {...register('socialLinks.linkedinUrl')}
            />
          </Field>
          <Field label="LinkedIn username" error={errors.socialLinks?.linkedinUsername?.message}>
            <Input autoCapitalize="none" {...register('socialLinks.linkedinUsername')} />
          </Field>
          <Field label="Public email" error={errors.socialLinks?.email?.message} className="sm:col-span-2">
            <Input type="email" inputMode="email" {...register('socialLinks.email')} />
          </Field>
        </div>
      </Card>

      <Card id="cta" title="Call to action" description="The closing prompt that invites visitors to get in touch.">
        <div className="grid gap-4">
          <Field label="Title" error={errors.ctaText?.title?.message}>
            <Input placeholder="Let’s build something great" {...register('ctaText.title')} />
          </Field>
          <Field label="Subtitle" error={errors.ctaText?.subtitle?.message}>
            <Input {...register('ctaText.subtitle')} />
          </Field>
        </div>
      </Card>

      <Card id="tech" title="Featured tech stack" description="Shown in your hero. Press Enter or comma to add.">
        <Field error={errors.featuredTechStack?.message}>
          <Controller
            control={control}
            name="featuredTechStack"
            render={({ field }) => (
              <ChipsInput value={field.value} onChange={field.onChange} onBlur={field.onBlur} placeholder="React Native" />
            )}
          />
        </Field>
      </Card>
    </>
  )
}
