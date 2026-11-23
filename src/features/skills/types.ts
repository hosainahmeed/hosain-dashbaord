export const SKILL_CATEGORIES = ['Frontend', 'Backend', 'Mobile', 'Tools', 'Design'] as const

export type SkillCategory = (typeof SKILL_CATEGORIES)[number]

export type Skill = {
  _id: string
  name: string
  category: SkillCategory
  icon?: string
  published: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export type SkillInput = Partial<Omit<Skill, '_id' | 'order' | 'createdAt' | 'updatedAt'>>
