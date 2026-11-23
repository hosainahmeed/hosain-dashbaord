export const PROJECT_CATEGORIES = [
  'Mobile',
  'Web',
  'Design System',
  'Full Stack',
  'Web App',
  'Branding',
  'Others',
] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export type ProjectStat = { label: string; value: string }

export type Project = {
  _id: string
  slug: string
  title: string
  category: ProjectCategory
  tags: string[]
  year: string
  desc: string
  fullDesc: string
  color: string
  client?: string
  role?: string
  duration?: string
  image?: string
  bannerImage?: string
  liveUrl?: string
  githubUrl?: string
  stats: ProjectStat[]
  features: string[]
  challenge?: string
  solution?: string
  appIcon?: string
  screenshots: string[]
  appStoreUrl?: string
  playStoreUrl?: string
  appSize?: string
  version?: string
  versionDate?: string
  whatsNew: string[]
  compatibility: string[]
  developer?: string
  appCategory?: string
  price?: string
  published: boolean
  featured: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export type ProjectInput = Partial<Omit<Project, '_id' | 'order' | 'createdAt' | 'updatedAt'>>
