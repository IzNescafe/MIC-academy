import { z } from 'zod'

export const lectureSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters').max(200),
  description: z.string().min(2, 'Description is required'),
  sequence: z.coerce.number().int().min(1).default(1),
  video_url: z.string().url().optional().or(z.literal('')),
  course_id: z.string().uuid(),
  max_files: z.coerce.number().int().min(1).max(5).default(1),
  material_type: z.string().optional(),
})

export type LectureInput = z.input<typeof lectureSchema>