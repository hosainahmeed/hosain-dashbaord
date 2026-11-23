export type Hero = {
  _id: string
  name: string
  tagline: string
  availabilityStatus: string
  location: string
  avatarUrl?: string
  cvUrl?: string
  welcomeMessage: string
  stats: { projectsCount: string; yearsExperience: string; clientsCount: string }
  socialLinks: {
    githubUrl: string
    githubUsername: string
    linkedinUrl: string
    linkedinUsername: string
    email: string
  }
  ctaText: { title: string; subtitle: string }
  featuredTechStack: string[]
}

export type HeroInput = Partial<Omit<Hero, '_id'>>
