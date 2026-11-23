import { z } from 'zod'
import { SKILL_CATEGORIES, type Skill, type SkillInput } from '@/features/skills/types'
import { requiredText } from '@/lib/validation'

export const skillSchema = z.object({
  name: requiredText('Name', 60),
  category: z.enum(SKILL_CATEGORIES, 'Pick a category'),
  icon: z.string(),
  published: z.boolean(),
})

export type SkillValues = z.infer<typeof skillSchema>

export const SKILL_FIELDS = Object.keys(skillSchema.shape)

export function skillToValues(item: Skill | null, category: SkillValues['category'] = 'Frontend'): SkillValues {
  return {
    name: item?.name ?? '',
    category: item?.category ?? category,
    icon: item?.icon ?? '',
    published: item?.published ?? true,
  }
}

export function skillToPayload(values: SkillValues, isNew: boolean): SkillInput {
  const payload: SkillInput = { ...values, name: values.name.trim() }
  if (isNew && !payload.icon) delete payload.icon
  return payload
}
