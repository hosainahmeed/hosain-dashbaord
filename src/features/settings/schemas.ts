import { z } from 'zod'
import type { Settings } from '@/features/settings/types'
import { optionalText } from '@/lib/validation'

export const SEO_TITLE_MAX = 60
export const SEO_DESCRIPTION_MAX = 160
export const CHAT_TEXT_MAX = 300
export const QUICK_REPLY_MAX = 2000

const DEFAULT_GREETING = 'Hi! Ask me anything about my work or an opportunity.'
const DEFAULT_OFFLINE = 'I’m away right now — leave a message and your email, and I’ll get back to you.'

export const settingsSchema = z.object({
  seo: z.object({
    title: z.string().max(SEO_TITLE_MAX, `Keep the title to ${SEO_TITLE_MAX} characters so it isn’t cut off`),
    description: z
      .string()
      .max(SEO_DESCRIPTION_MAX, `Keep the description to ${SEO_DESCRIPTION_MAX} characters so it isn’t cut off`),
    ogImage: z.string(),
    keywords: z.array(z.string()).max(20, 'Keep it to 20 keywords or fewer'),
  }),
  availability: z.object({
    open: z.boolean(),
    workTypes: z.array(z.string()).max(10, 'Keep it to 10 work types or fewer'),
    timezone: optionalText(40),
    note: optionalText(240),
  }),
  contactEmail: z.union([z.literal(''), z.email('Enter a valid email address')]),
  alerts: z.object({
    emailTo: z.union([z.literal(''), z.email('Enter a valid email address')]),
    linkOpened: z.boolean(),
    cvDownloaded: z.boolean(),
    returningVisitor: z.boolean(),
    newMessage: z.boolean(),
    newChat: z.boolean(),
  }),
  chat: z.object({
    enabled: z.boolean(),
    greeting: optionalText(CHAT_TEXT_MAX),
    offlineMessage: optionalText(CHAT_TEXT_MAX),
    quickReplies: z
      .array(
        z
          .string()
          .refine((value) => value.trim().length > 0, 'Fill in this reply or remove it')
          .refine((value) => value.length <= QUICK_REPLY_MAX, `Keep replies under ${QUICK_REPLY_MAX} characters`),
      )
      .max(20, 'Keep it to 20 quick replies or fewer'),
  }),
})

export type SettingsValues = z.infer<typeof settingsSchema>

export const SETTINGS_FIELDS = Object.keys(settingsSchema.shape)

export function settingsToValues(settings: Settings | null): SettingsValues {
  return {
    seo: {
      title: settings?.seo?.title ?? '',
      description: settings?.seo?.description ?? '',
      ogImage: settings?.seo?.ogImage ?? '',
      keywords: settings?.seo?.keywords ?? [],
    },
    availability: {
      open: settings?.availability?.open ?? true,
      workTypes: settings?.availability?.workTypes ?? [],
      timezone: settings?.availability?.timezone ?? '',
      note: settings?.availability?.note ?? '',
    },
    contactEmail: settings?.contactEmail ?? '',
    alerts: {
      emailTo: settings?.alerts?.emailTo ?? '',
      linkOpened: settings?.alerts?.linkOpened ?? true,
      cvDownloaded: settings?.alerts?.cvDownloaded ?? true,
      returningVisitor: settings?.alerts?.returningVisitor ?? true,
      newMessage: settings?.alerts?.newMessage ?? true,
      newChat: settings?.alerts?.newChat ?? true,
    },
    chat: {
      enabled: settings?.chat?.enabled ?? true,
      greeting: settings?.chat?.greeting ?? DEFAULT_GREETING,
      offlineMessage: settings?.chat?.offlineMessage ?? DEFAULT_OFFLINE,
      quickReplies: settings?.chat?.quickReplies ?? [],
    },
  }
}
