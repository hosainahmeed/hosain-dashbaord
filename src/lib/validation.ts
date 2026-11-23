import { z } from 'zod'

export const optionalUrl = z.union([
  z.literal(''),
  z.url({ protocol: /^https?$/, error: 'Enter a full URL starting with https://' }),
])

export const optionalEmail = z.union([z.literal(''), z.email('Enter a valid email address')])

export const requiredText = (label: string, max = 200) =>
  z
    .string()
    .refine((value) => value.trim().length > 0, `${label} is required`)
    .refine((value) => value.length <= max, `${label} must be ${max} characters or fewer`)

export const optionalText = (max = 500) => z.string().max(max, `Keep this under ${max} characters`)

export const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Pick a month')

export const emptyToUndefined = <T extends Record<string, unknown>>(values: T): Partial<T> =>
  Object.fromEntries(Object.entries(values).filter(([, value]) => value !== '')) as Partial<T>
