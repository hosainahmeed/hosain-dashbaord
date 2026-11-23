import { z } from 'zod'
import type { Hero } from '@/features/profile/types'
import { optionalEmail, optionalText, optionalUrl, requiredText } from '@/lib/validation'

export const heroSchema = z.object({
  name: requiredText('Name', 80),
  tagline: optionalText(160),
  availabilityStatus: optionalText(80),
  location: optionalText(80),
  welcomeMessage: optionalText(600),
  avatarUrl: z.string(),
  cvUrl: z.string(),
  stats: z.object({
    projectsCount: optionalText(12),
    yearsExperience: optionalText(12),
    clientsCount: optionalText(12),
  }),
  socialLinks: z.object({
    githubUrl: optionalUrl,
    githubUsername: optionalText(60),
    linkedinUrl: optionalUrl,
    linkedinUsername: optionalText(60),
    email: optionalEmail,
  }),
  ctaText: z.object({ title: optionalText(120), subtitle: optionalText(240) }),
  featuredTechStack: z.array(z.string()).max(24, 'Keep it to 24 items or fewer'),
})

export type HeroValues = z.infer<typeof heroSchema>

export const HERO_FIELDS = Object.keys(heroSchema.shape)

export function heroToValues(hero: Hero | null): HeroValues {
  return {
    name: hero?.name ?? '',
    tagline: hero?.tagline ?? '',
    availabilityStatus: hero?.availabilityStatus ?? '',
    location: hero?.location ?? '',
    welcomeMessage: hero?.welcomeMessage ?? '',
    avatarUrl: hero?.avatarUrl ?? '',
    cvUrl: hero?.cvUrl ?? '',
    stats: {
      projectsCount: hero?.stats?.projectsCount ?? '',
      yearsExperience: hero?.stats?.yearsExperience ?? '',
      clientsCount: hero?.stats?.clientsCount ?? '',
    },
    socialLinks: {
      githubUrl: hero?.socialLinks?.githubUrl ?? '',
      githubUsername: hero?.socialLinks?.githubUsername ?? '',
      linkedinUrl: hero?.socialLinks?.linkedinUrl ?? '',
      linkedinUsername: hero?.socialLinks?.linkedinUsername ?? '',
      email: hero?.socialLinks?.email ?? '',
    },
    ctaText: { title: hero?.ctaText?.title ?? '', subtitle: hero?.ctaText?.subtitle ?? '' },
    featuredTechStack: hero?.featuredTechStack ?? [],
  }
}
