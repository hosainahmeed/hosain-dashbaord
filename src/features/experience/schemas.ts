import { z } from 'zod'
import { EMPLOYMENT_TYPES, type Experience, type ExperienceInput } from '@/features/experience/types'
import { emptyToUndefined, optionalText, optionalUrl, requiredText, yearMonth } from '@/lib/validation'

export const experienceSchema = z
  .object({
    company: requiredText('Company', 120),
    role: requiredText('Role', 120),
    companyUrl: optionalUrl,
    logo: z.string(),
    location: optionalText(120),
    employmentType: z.enum(EMPLOYMENT_TYPES, 'Pick an employment type'),
    startDate: yearMonth,
    current: z.boolean(),
    endDate: z.string(),
    summary: optionalText(1000),
    achievements: z.array(z.string().max(400, 'Keep each achievement under 400 characters')),
    tech: z.array(z.string()).max(30, 'Keep it to 30 items or fewer'),
    published: z.boolean(),
  })
  .superRefine((values, ctx) => {
    if (values.current) return
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(values.endDate)) {
      ctx.addIssue({ code: 'custom', path: ['endDate'], message: 'Pick an end month, or mark this as your current role' })
    } else if (values.endDate < values.startDate) {
      ctx.addIssue({ code: 'custom', path: ['endDate'], message: 'End month can’t be before the start month' })
    }
  })

export type ExperienceValues = z.infer<typeof experienceSchema>

export const EXPERIENCE_FIELDS = [
  'company',
  'role',
  'companyUrl',
  'logo',
  'location',
  'employmentType',
  'startDate',
  'endDate',
  'summary',
  'achievements',
  'tech',
  'published',
]

export function experienceToValues(item: Experience | null): ExperienceValues {
  return {
    company: item?.company ?? '',
    role: item?.role ?? '',
    companyUrl: item?.companyUrl ?? '',
    logo: item?.logo ?? '',
    location: item?.location ?? '',
    employmentType: item?.employmentType ?? 'Full-time',
    startDate: item?.startDate ?? '',
    current: item ? !item.endDate : false,
    endDate: item?.endDate ?? '',
    summary: item?.summary ?? '',
    achievements: item?.achievements ?? [],
    tech: item?.tech ?? [],
    published: item?.published ?? true,
  }
}

export function experienceToPayload(values: ExperienceValues, isNew: boolean): ExperienceInput {
  const { current, ...rest } = values
  const base: ExperienceInput = {
    ...rest,
    company: rest.company.trim(),
    role: rest.role.trim(),
    achievements: rest.achievements.map((item) => item.trim()).filter(Boolean),
    endDate: current ? null : rest.endDate,
  }
  return isNew ? { ...emptyToUndefined(base), endDate: base.endDate } : base
}
