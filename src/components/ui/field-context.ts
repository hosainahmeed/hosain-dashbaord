import { createContext, useContext, type AriaAttributes } from 'react'

export type FieldControl = {
  id: string
  describedBy?: string
  invalid: boolean
}

export const FieldContext = createContext<FieldControl | null>(null)

export function useFieldControl(props: {
  id?: string
  'aria-describedby'?: string
  'aria-invalid'?: AriaAttributes['aria-invalid']
}) {
  const field = useContext(FieldContext)
  const invalidProp = props['aria-invalid']
  return {
    id: props.id ?? field?.id,
    'aria-describedby': props['aria-describedby'] ?? field?.describedBy,
    'aria-invalid': invalidProp ?? (field?.invalid ? true : undefined),
  }
}
