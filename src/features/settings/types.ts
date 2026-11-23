export type Settings = {
  _id: string
  seo: { title: string; description: string; ogImage?: string; keywords: string[] }
  availability: { open: boolean; workTypes: string[]; timezone: string; note?: string }
  contactEmail: string
  alerts: SettingsAlerts
  chat: ChatSettings
}

export type ChatSettings = {
  enabled: boolean
  greeting: string
  offlineMessage: string
  quickReplies: string[]
}

export type SettingsAlerts = {
  emailTo: string
  linkOpened: boolean
  cvDownloaded: boolean
  returningVisitor: boolean
  newMessage: boolean
  newChat: boolean
}

export type SettingsInput = Partial<Omit<Settings, '_id'>>
