import { z } from 'zod'

export const courseSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters').max(200),
  slug: z.string().min(2).max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase letters, numbers, and hyphens'),
  description: z.string().optional(),
  club_id: z.string().uuid('Invalid club'),
  instructor_id: z.string().uuid('Invalid instructor').optional(),
  thumbnail_url: z.string().url().optional().or(z.literal('')),
  is_published: z.boolean(),
})

export type CourseInput = z.input<typeof courseSchema>