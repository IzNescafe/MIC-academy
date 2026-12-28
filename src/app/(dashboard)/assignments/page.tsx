import Link from 'next/link'
import { requireUser } from '@/lib/auth/get-user'
import { createAdminClient } from '@/lib/supabase/server'
import type { Assignment, Course } from '@/types/database'

type AssignmentWithCourse = Assignment & {
  courses: Pick<Course, 'id' | 'title'> | null
}

export default async function AssignmentsPage() {
  const user = await requireUser()
  const adminClient = createAdminClient()

  const { data: assignments } = await adminClient
    .from('assignments')
    .select('*, courses(id, title)')
    .order('due_date', { ascending: true })

  const { data: submissions } = await adminClient
    .from('submissions')
    .select('assignment_id, status, score')
    .eq('student_id', user.id)

  const submissionMap = new Map(
    (submissions ?? []).map((s) => [s.assignment_id, s])
  )

  const assignmentList = (assignments ?? []) as AssignmentWithCourse[]
  const isStudent = user.roles?.name === 'student'

  return (
    <div className="mx-auto max-w-[1080px] p-6">
      <div className="mb-6">
        <h1 className="text-[24px] font-bold text-[#111111]">Assignments</h1>
        <p className="mt-1 text-[14px] text-[#5B5342]">
          {isStudent ? 'Your assignments across all enrolled courses.' : 'All assignments across courses.'}
        </p>
      </div>

      {assignmentList.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#D6C6A8] bg-[#FAF6E8] p-8 text-center">
          <p className="text-[14px] text-[#5B5342]">No assignments yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {assignmentList.map((assignment) => {
            const sub = submissionMap.get(assignment.id)
            const status = sub?.status ?? 'not_submitted'
            return (
              <Link
                key={assignment.id}
                href={`/courses/${assignment.courses?.id}/assignments/${assignment.id}`}
                className="block rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-4 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[16px] font-medium text-[#111111]">{assignment.title}</p>
                    <p className="mt-1 text-[13px] text-[#5B5342]">
                      Course: {assignment.courses?.title || '—'}
                    </p>
                    <p className="mt-1 text-[12px] text-[#5B5342]">
                      Due: {assignment.due_date ? new Date(assignment.due_date).toLocaleString() : '—'}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {assignment.requires_github && (
                      <span className="rounded-full bg-[#D4C7A9] px-3 py-1 text-[12px] text-[#111111]">
                        GitHub Required
                      </span>
                    )}
                    <span
                      className={`rounded-full px-3 py-1 text-[12px] capitalize ${
                        status === 'graded'
                          ? 'bg-[#355E3B] text-white'
                          : status === 'submitted'
                          ? 'bg-[#FBF3C9] text-[#111111]'
                          : 'bg-[#EAE2C6] text-[#5B5342]'
                      }`}
                    >
                      {status.replace('_', ' ')}
                    </span>
                    {sub?.score !== null && sub?.score !== undefined && (
                      <span className="text-[12px] text-[#5B5342]">Score: {sub.score}</span>
                    )}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}