import { z } from 'zod'

export const submissionSchema = z.object({
  assignment_id: z.string().uuid(),
  repo_url: z.string().url('Invalid repository URL').optional().or(z.literal('')),
})

export const gradeSchema = z.object({
  score: z.coerce.number().int().min(0),
  feedback: z.string().optional(),
})

export type SubmissionInput = z.input<typeof submissionSchema>
export type GradeInput = z.input<typeof gradeSchema>