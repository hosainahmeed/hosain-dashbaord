export type UploadFolder = 'projects' | 'avatars' | 'logos' | 'cv' | 'og' | 'skills'

export type UploadResult = {
  url: string
  publicId: string
  resourceType: string
  bytes: number
  width?: number
  height?: number
}

export type UploadKind = 'image' | 'pdf'
