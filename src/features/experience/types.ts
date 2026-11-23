export const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'] as const

export type EmploymentType = (typeof EMPLOYMENT_TYPES)[number]

export type Experience = {
  _id: string
  company: string
  role: string
  companyUrl?: string
  logo?: string
  location?: string
  employmentType: EmploymentType
  startDate: string
  endDate?: string | null
  summary?: string
  achievements: string[]
  tech: string[]
  published: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export type ExperienceInput = Partial<Omit<Experience, '_id' | 'order' | 'createdAt' | 'updatedAt'>>
