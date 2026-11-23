export type Testimonial = {
  _id: string
  name: string
  role?: string
  company?: string
  quote: string
  avatar?: string
  linkedinUrl?: string
  published: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export type TestimonialInput = Partial<Omit<Testimonial, '_id' | 'order' | 'createdAt' | 'updatedAt'>>
