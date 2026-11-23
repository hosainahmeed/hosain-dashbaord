import { z } from 'zod'
import type { TrackedLink, TrackedLinkInput } from '@/features/links/types'
import { emptyToUndefined, optionalEmail, optionalText, requiredText } from '@/lib/validation'

export const CUSTOM_TARGET = 'custom'

export const linkSchema = z
  .object({
    label: requiredText('Name', 120),
    company: optionalText(120),
    email: optionalEmail,
    note: optionalText(1000),
    target: z.string(),
    customPath: z.string(),
  })
  .refine((values) => values.target !== CUSTOM_TARGET || /^\/\S*$/.test(values.customPath.trim()), {
    path: ['customPath'],
    message: 'Start the path with /, for example /projects/my-app',
  })

export type LinkValues = z.infer<typeof linkSchema>

export const LINK_FIELDS = ['label', 'company', 'email', 'note']

export const isPresetPath = (path: string) => path === '/' || path === '/projects' || /^\/projects\/[\w-]+$/.test(path)

export function linkToValues(item: TrackedLink | null): LinkValues {
  const path = item?.targetPath ?? '/'
  const preset = isPresetPath(path)
  return {
    label: item?.label ?? '',
    company: item?.company ?? '',
    email: item?.email ?? '',
    note: item?.note ?? '',
    target: preset ? path : CUSTOM_TARGET,
    customPath: preset ? '' : path,
  }
}

export function linkToPayload(values: LinkValues, isNew: boolean): TrackedLinkInput {
  const payload = {
    label: values.label.trim(),
    company: values.company.trim(),
    email: values.email.trim(),
    note: values.note.trim(),
    targetPath: values.target === CUSTOM_TARGET ? values.customPath.trim() : values.target,
  }
  return isNew ? emptyToUndefined(payload) : payload
}
