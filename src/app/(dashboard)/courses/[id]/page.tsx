import Link from 'next/link'
import { notFound } from 'next/navigation'
import { requireUser } from '@/lib/auth/get-user'
import { createAdminClient } from '@/lib/supabase/server'
import { EnrollButton } from './enroll-button'
import { PublishButton } from './publish-button'
import type { Course, Club, Profile, Lecture, Assignment } from '@/types/database'

type CourseDetail = Course & {
  clubs: Pick<Club, 'name'> | null
  profiles: Pick<Profile, 'full_name'> | null
}

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser()
  const { id } = await params
  const adminClient = createAdminClient()

  const [courseRes, lecturesRes, assignmentsRes, enrollmentRes] = await Promise.all([
    adminClient
      .from('courses')
      .select('*, clubs(name), profiles(full_name)')
      .eq('id', id)
      .single(),
    adminClient
      .from('lectures')
      .select('*')
      .eq('course_id', id)
      .order('sequence', { ascending: true }),
    adminClient
      .from('assignments')
      .select('*')
      .eq('course_id', id)
      .order('created_at', { ascending: false }),
    adminClient
      .from('course_enrollments')
      .select('id')
      .eq('course_id', id)
      .eq('student_id', user.id)
      .single(),
  ])

  const course = courseRes.data
  if (!course) notFound()

  const courseDetail = course as CourseDetail

  const { data: membership } = await adminClient
    .from('club_members')
    .select('id')
    .eq('club_id', courseDetail.club_id)
    .eq('user_id', user.id)
    .eq('is_active', true)
    .single()

  const isClubMember = !!membership
  const isEnrolled = !!enrollmentRes.data
  const lectureList = (lecturesRes.data ?? []) as Lecture[]
  const assignmentList = (assignmentsRes.data ?? []) as Assignment[]

  const roleName = user.roles?.name
  const canManage =
    roleName === 'admin' ||
    ['club_leader', 'vice_leader', 'technical_coordinator'].includes(roleName ?? '') ||
    courseDetail.instructor_id === user.id
  const isStudent = roleName === 'student'

  return (
    <div className="mx-auto max-w-[1080px] p-6">
      <div className="mb-6">
        <Link href="/courses" className="text-[14px] text-[#355E3B]">
          ← Back to Courses
        </Link>

        <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-[24px] font-bold text-[#111111]">{courseDetail.title}</h1>
            <p className="mt-1 text-[14px] text-[#5B5342]">
              {courseDetail.description || 'No description'}
            </p>
            <p className="mt-1 text-[12px] text-[#5B5342]">
              Club: {courseDetail.clubs?.name || '—'} · Instructor: {courseDetail.profiles?.full_name || '—'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isStudent && (
              <>
                {!isClubMember ? (
                  <Link
                    href={`/clubs/${courseDetail.club_id}`}
                    className="h-[40px] rounded-md bg-[#D4C7A9] px-5 text-[14px] leading-[40px] text-[#111111]"
                  >
                    Join Club First
                  </Link>
                ) : courseDetail.is_published ? (
                  <EnrollButton courseId={id} isEnrolled={isEnrolled} />
                ) : null}
              </>
            )}

            {canManage && (
              <PublishButton courseId={id} isPublished={courseDetail.is_published} />
            )}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Lectures */}
        <div className="rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[18px] font-bold text-[#111111]">
              Lectures ({lectureList.length})
            </h2>
            {canManage && (
              <Link
                href={`/courses/${id}/lectures/new`}
                className="rounded-md bg-[#355E3B] px-4 py-2 text-[14px] text-[#F4F3EF]"
              >
                + New Lecture
              </Link>
            )}
          </div>

          {lectureList.length === 0 ? (
            <p className="text-[14px] text-[#5B5342]">No lectures yet.</p>
          ) : (
            <div className="space-y-3">
              {lectureList.map((lecture) => (
                <div key={lecture.id} className="rounded-lg border border-[#D6C6A8] bg-white p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[14px] font-medium text-[#111111]">
                        {lecture.sequence}. {lecture.title}
                      </p>
                      <p className="mt-1 text-[12px] text-[#5B5342]">
                        {lecture.description || 'No description'}
                      </p>
                    </div>
                    {lecture.video_url && (
                      <a
                        href={lecture.video_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-md bg-[#D4C7A9] px-3 py-1 text-[12px] text-[#111111]"
                      >
                        External Link
                      </a>
                    )}
                  </div>

                  {lecture.file_urls && lecture.file_urls.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2 border-t border-[#EAE2C6] pt-3">
                      {lecture.file_urls.map((url, i) => (
                        <a
                          key={i}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md border border-[#D6C6A8] bg-[#FDF7DF] px-3 py-1 text-[12px] text-[#355E3B] underline"
                        >
                          File {i + 1}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Assignments */}
        <div className="rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[18px] font-bold text-[#111111]">
              Assignments ({assignmentList.length})
            </h2>
            {canManage && (
              <Link
                href={`/courses/${id}/assignments/new`}
                className="rounded-md bg-[#355E3B] px-4 py-2 text-[14px] text-[#F4F3EF]"
              >
                + New Assignment
              </Link>
            )}
          </div>

          {assignmentList.length === 0 ? (
            <p className="text-[14px] text-[#5B5342]">No assignments yet.</p>
          ) : (
            <div className="space-y-3">
              {assignmentList.map((assignment) => (
                <div
                  key={assignment.id}
                  className="rounded-lg border border-[#D6C6A8] bg-white p-4 hover:shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[14px] font-medium text-[#111111]">{assignment.title}</p>
                      <p className="mt-1 text-[12px] text-[#5B5342]">
                        Due: {assignment.due_date ? new Date(assignment.due_date).toLocaleDateString() : '—'}
                      </p>
                    </div>
                    {assignment.requires_github && (
                      <span className="rounded-full bg-[#D4C7A9] px-3 py-1 text-[12px] text-[#111111]">
                        GitHub Required
                      </span>
                    )}
                  </div>

                  {assignment.file_urls && assignment.file_urls.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2 border-t border-[#EAE2C6] pt-3">
                      {assignment.file_urls.map((url, i) => (
                        <a
                          key={i}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md border border-[#D6C6A8] bg-[#FDF7DF] px-3 py-1 text-[12px] text-[#355E3B] underline"
                        >
                          File {i + 1}
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="mt-3 border-t border-[#EAE2C6] pt-3">
                    <Link
                      href={`/courses/${id}/assignments/${assignment.id}`}
                      className="text-[13px] font-medium text-[#355E3B] underline"
                    >
                      View Assignment →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}