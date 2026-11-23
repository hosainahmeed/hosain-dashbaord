import { Controller, useFormContext } from 'react-hook-form'
import { Field, Input } from '@/components/ui'
import type { ProjectValues } from '@/features/projects/schemas'

const toSixDigit = (value: string) => {
  if (/^#[0-9a-fA-F]{6}$/.test(value)) return value
  if (/^#[0-9a-fA-F]{3}$/.test(value)) return `#${[...value.slice(1)].map((char) => char + char).join('')}`
  return '#000000'
}

export function ColorField() {
  const {
    control,
    formState: { errors },
  } = useFormContext<ProjectValues>()

  return (
    <Field label="Brand color" helper="Accent used on the project page." error={errors.color?.message}>
      <Controller
        control={control}
        name="color"
        render={({ field }) => (
          <div className="flex items-center gap-2">
            <input
              type="color"
              aria-label="Pick brand color"
              value={toSixDigit(field.value)}
              onChange={(event) => field.onChange(event.target.value)}
              className="h-11 w-14 shrink-0 cursor-pointer rounded-[12px] bg-fill p-1.5"
            />
            <div className="flex-1">
              <Input
                value={field.value}
                onChange={(event) => field.onChange(event.target.value.trim())}
                onBlur={field.onBlur}
                ref={field.ref}
                maxLength={7}
                spellCheck={false}
                className="font-mono uppercase"
              />
            </div>
          </div>
        )}
      />
    </Field>
  )
}
