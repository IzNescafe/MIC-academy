import { z } from 'zod'

export const assignmentSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters').max(200),
  description: z.string().min(2, 'Description is required'),
  instructions: z.string().min(2, 'Instructions are required'),
  due_date: z.string().min(1, 'Due date is required'),
  max_score: z.coerce.number().int().min(0),
  requires_github: z.boolean(),
  course_id: z.string().uuid(),
  max_files: z.coerce.number().int().min(1).max(5).default(1),
})

export type AssignmentInput = z.input<typeof assignmentSchema>