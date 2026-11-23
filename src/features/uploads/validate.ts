import type { UploadKind } from '@/features/uploads/types'

const MB = 1024 * 1024

const RULES: Record<UploadKind, { types: string[]; maxBytes: number; label: string }> = {
  image: {
    types: ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/gif'],
    maxBytes: 5 * MB,
    label: 'JPG, PNG, WebP, SVG or GIF up to 5 MB',
  },
  pdf: { types: ['application/pdf'], maxBytes: 10 * MB, label: 'PDF up to 10 MB' },
}

export const acceptFor = (kind: UploadKind) => RULES[kind].types.join(',')

export const hintFor = (kind: UploadKind) => RULES[kind].label

export function validateFile(file: File, kind: UploadKind): string | null {
  const rule = RULES[kind]
  if (!rule.types.includes(file.type)) return `Unsupported file type. Use ${rule.label}.`
  if (file.size > rule.maxBytes) return `That file is too large. Use ${rule.label}.`
  return null
}
