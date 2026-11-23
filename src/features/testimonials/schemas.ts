import { z } from 'zod'
import type { Testimonial, TestimonialInput } from '@/features/testimonials/types'
import { emptyToUndefined, optionalText, optionalUrl, requiredText } from '@/lib/validation'

export const QUOTE_MAX = 600

export const testimonialSchema = z.object({
  name: requiredText('Name', 80),
  role: optionalText(80),
  company: optionalText(80),
  quote: requiredText('Quote', QUOTE_MAX),
  avatar: z.string(),
  linkedinUrl: optionalUrl,
  published: z.boolean(),
})

export type TestimonialValues = z.infer<typeof testimonialSchema>

export const TESTIMONIAL_FIELDS = Object.keys(testimonialSchema.shape)

export function testimonialToValues(item: Testimonial | null): TestimonialValues {
  return {
    name: item?.name ?? '',
    role: item?.role ?? '',
    company: item?.company ?? '',
    quote: item?.quote ?? '',
    avatar: item?.avatar ?? '',
    linkedinUrl: item?.linkedinUrl ?? '',
    published: item?.published ?? true,
  }
}

export function testimonialToPayload(values: TestimonialValues, isNew: boolean): TestimonialInput {
  const payload = { ...values, name: values.name.trim(), quote: values.quote.trim() }
  return isNew ? emptyToUndefined(payload) : payload
}
