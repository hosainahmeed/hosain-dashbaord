export type TrackedLink = {
  _id: string
  code: string
  label: string
  company?: string
  email?: string
  note?: string
  targetPath: string
  url: string
  opens: number
  firstOpenedAt: string | null
  lastOpenedAt: string | null
  visitorIds: string[]
  active: boolean
  createdAt: string
  updatedAt: string
}

export type TrackedLinkInput = {
  label?: string
  company?: string
  email?: string
  note?: string
  targetPath?: string
  active?: boolean
}
