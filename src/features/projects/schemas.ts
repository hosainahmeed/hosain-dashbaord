import { z } from 'zod'
import { PROJECT_CATEGORIES, type Project, type ProjectInput } from '@/features/projects/types'
import { optionalText, optionalUrl, requiredText } from '@/lib/validation'

export const projectSchema = z.object({
  title: requiredText('Title', 120),
  slug: z.union([
    z.literal(''),
    z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and single hyphens'),
  ]),
  category: z.enum(PROJECT_CATEGORIES, 'Pick a category'),
  year: requiredText('Year', 20),
  color: z.string().regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/, 'Use a hex color like #a291fd'),
  desc: requiredText('One-line summary', 200),
  client: optionalText(120),
  role: optionalText(120),
  duration: optionalText(80),
  tags: z.array(z.string()).max(20, 'Keep it to 20 tags or fewer'),
  fullDesc: optionalText(10000),
  image: z.string(),
  bannerImage: z.string(),
  screenshots: z.array(z.string()).max(20, 'Keep it to 20 screenshots or fewer'),
  stats: z.array(
    z
      .object({ label: z.string().max(60), value: z.string().max(30) })
      .refine((stat) => (stat.label.trim() === '') === (stat.value.trim() === ''), {
        message: 'Fill in both the value and the label, or remove the row',
        path: ['value'],
      }),
  ),
  features: z.array(z.string().max(400, 'Keep each feature under 400 characters')),
  challenge: optionalText(5000),
  solution: optionalText(5000),
  liveUrl: optionalUrl,
  githubUrl: optionalUrl,
  appStoreUrl: optionalUrl,
  playStoreUrl: optionalUrl,
  appIcon: z.string(),
  appCategory: optionalText(60),
  developer: optionalText(80),
  version: optionalText(30),
  versionDate: optionalText(30),
  appSize: optionalText(30),
  price: optionalText(30),
  compatibility: z.array(z.string()),
  whatsNew: z.array(z.string()),
  published: z.boolean(),
  featured: z.boolean(),
})

export type ProjectValues = z.infer<typeof projectSchema>

export const PROJECT_FIELDS = Object.keys(projectSchema.shape)

const OPTIONAL_TEXT_FIELDS = [
  'client',
  'role',
  'duration',
  'image',
  'bannerImage',
  'challenge',
  'solution',
  'liveUrl',
  'githubUrl',
  'appStoreUrl',
  'playStoreUrl',
  'appIcon',
  'appCategory',
  'developer',
  'version',
  'versionDate',
  'appSize',
  'price',
] as const

export function projectToValues(project: Project | null): ProjectValues {
  const text = (value?: string) => value ?? ''
  return {
    title: text(project?.title),
    slug: text(project?.slug),
    category: project?.category ?? 'Web',
    year: project?.year ?? String(new Date().getFullYear()),
    color: project?.color || '#a291fd',
    desc: text(project?.desc),
    client: text(project?.client),
    role: text(project?.role),
    duration: text(project?.duration),
    tags: project?.tags ?? [],
    fullDesc: text(project?.fullDesc),
    image: text(project?.image),
    bannerImage: text(project?.bannerImage),
    screenshots: project?.screenshots ?? [],
    stats: project?.stats ?? [],
    features: project?.features ?? [],
    challenge: text(project?.challenge),
    solution: text(project?.solution),
    liveUrl: text(project?.liveUrl),
    githubUrl: text(project?.githubUrl),
    appStoreUrl: text(project?.appStoreUrl),
    playStoreUrl: text(project?.playStoreUrl),
    appIcon: text(project?.appIcon),
    appCategory: text(project?.appCategory),
    developer: text(project?.developer),
    version: text(project?.version),
    versionDate: text(project?.versionDate),
    appSize: text(project?.appSize),
    price: text(project?.price),
    compatibility: project?.compatibility ?? [],
    whatsNew: project?.whatsNew ?? [],
    published: project?.published ?? false,
    featured: project?.featured ?? false,
  }
}

const cleanList = (items: string[]) => items.map((item) => item.trim()).filter(Boolean)

export function valuesToPayload(values: ProjectValues, isNew: boolean): ProjectInput {
  const payload: ProjectInput = {
    ...values,
    title: values.title.trim(),
    desc: values.desc.trim(),
    tags: cleanList(values.tags),
    features: cleanList(values.features),
    compatibility: cleanList(values.compatibility),
    whatsNew: cleanList(values.whatsNew),
    stats: values.stats
      .map((stat) => ({ label: stat.label.trim(), value: stat.value.trim() }))
      .filter((stat) => stat.label && stat.value),
  }
  if (!values.slug) delete payload.slug
  if (isNew) {
    for (const field of OPTIONAL_TEXT_FIELDS) {
      if (!payload[field]) delete payload[field]
    }
  }
  return payload
}
