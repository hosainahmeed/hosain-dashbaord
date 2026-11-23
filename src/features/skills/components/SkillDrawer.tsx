import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { Field, FormDrawer, ImageUpload, Input, Select, Switch, useToast } from '@/components/ui'
import { useCreateSkillMutation, useUpdateSkillMutation } from '@/features/skills/api'
import { SKILL_FIELDS, skillSchema, skillToPayload, skillToValues, type SkillValues } from '@/features/skills/schemas'
import { SKILL_CATEGORIES, type Skill, type SkillCategory } from '@/features/skills/types'
import { applyFieldErrors, getErrorMessage } from '@/lib/errors'

const FORM_ID = 'skill-form'

type SkillDrawerProps = {
  open: boolean
  item: Skill | null
  defaultCategory?: SkillCategory
  onClose: () => void
}

export function SkillDrawer({ open, item, defaultCategory, onClose }: SkillDrawerProps) {
  const toast = useToast()
  const [createSkill, createState] = useCreateSkillMutation()
  const [updateSkill, updateState] = useUpdateSkillMutation()
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm<SkillValues>({
    resolver: zodResolver(skillSchema),
    defaultValues: skillToValues(item, defaultCategory),
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      const payload = skillToPayload(values, !item)
      if (item) await updateSkill({ id: item._id, body: payload }).unwrap()
      else await createSkill(payload).unwrap()
      reset(values)
      toast.success(item ? 'Skill saved' : 'Skill added')
      onClose()
    } catch (error) {
      applyFieldErrors(error, setError, SKILL_FIELDS)
      toast.error(getErrorMessage(error, 'Couldn’t save this skill.'))
    }
  })

  return (
    <FormDrawer
      open={open}
      onClose={onClose}
      title={item ? 'Edit skill' : 'Add skill'}
      formId={FORM_ID}
      saving={createState.isLoading || updateState.isLoading}
      dirty={isDirty}
    >
      <form id={FORM_ID} onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        <Field label="Name" error={errors.name?.message}>
          <Input placeholder="TypeScript" {...register('name')} />
        </Field>
        <Field label="Category" error={errors.category?.message}>
          <Select options={SKILL_CATEGORIES} {...register('category')} />
        </Field>
        <Field label="Icon" optional helper="SVG or PNG with a transparent background works best.">
          <Controller
            control={control}
            name="icon"
            render={({ field }) => (
              <ImageUpload value={field.value} onChange={field.onChange} folder="skills" label="Icon" />
            )}
          />
        </Field>
        <Controller
          control={control}
          name="published"
          render={({ field }) => (
            <Switch
              checked={field.value}
              onCheckedChange={field.onChange}
              label="Published"
              description="Show this skill on your portfolio."
            />
          )}
        />
      </form>
    </FormDrawer>
  )
}
