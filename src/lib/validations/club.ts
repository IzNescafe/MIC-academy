import { z } from 'zod'

export const clubSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens'),
  description: z.string().optional(),
  logo_url: z.string().url().optional().or(z.literal('')),
})

export type ClubInput = z.input<typeof clubSchema>