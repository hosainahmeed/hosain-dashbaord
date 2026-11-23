const trimSlash = (value: string) => value.replace(/\/+$/, '')

export const API_BASE_URL = trimSlash(
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api/v1',
)
export const SITE_URL = trimSlash(import.meta.env.VITE_SITE_URL ?? 'http://localhost:5173')

export const projectPreviewUrl = (slug: string) => `${SITE_URL}/projects/${slug}`
