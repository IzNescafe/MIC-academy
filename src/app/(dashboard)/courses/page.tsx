import Link from 'next/link'
import { requireUser } from '@/lib/auth/get-user'
import { createAdminClient } from '@/lib/supabase/server'
import type { Course, Club, Profile } from '@/types/database'

type CourseWithRelations = Course & {
  clubs: Pick<Club, 'name'> | null
  profiles: Pick<Profile, 'full_name'> | null
}

export default async function CoursesPage() {
  const user = await requireUser()
  const adminClient = createAdminClient()

  const { data: courses } = await adminClient
    .from('courses')
    .select('*, clubs(name), profiles(full_name)')
    .order('created_at', { ascending: false })

  const { data: enrollments } = await adminClient
    .from('course_enrollments')
    .select('course_id')
    .eq('student_id', user.id)

  const enrolledCourseIds = new Set((enrollments ?? []).map((e) => e.course_id))
  const courseList = (courses ?? []) as CourseWithRelations[]
  const canCreate = ['admin', 'club_leader', 'vice_leader', 'technical_coordinator'].includes(
    user.roles?.name ?? ''
  )

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="mr-auto text-2xl font-bold text-[#111111]">Courses</h1>

        <input
          type="text"
          placeholder="Search courses..."
          className="h-10 w-[360px] rounded-md border border-[#D6C6A8] bg-[#FAF6E8] px-3 text-sm"
        />

        <select className="h-10 w-[160px] rounded-md border border-[#D6C6A8] bg-[#FAF6E8] px-2 text-sm">
          <option>All</option>
          <option>Enrolled</option>
          <option>Instructing</option>
        </select>

        {canCreate && (
          <Link
            href="/courses/new"
            className="flex h-10 w-[160px] items-center justify-center rounded-md bg-[#355E3B] text-sm font-medium text-white shadow-sm"
          >
            + New Course
          </Link>
        )}
      </div>

      {courseList.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#D6C6A8] bg-[#FAF6E8] p-8 text-center">
          <p className="text-sm text-[#5B5342]">No courses yet. Create the first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courseList.map((course) => {
            const isEnrolled = enrolledCourseIds.has(course.id)
            return (
              <Link
                key={course.id}
                href={`/courses/${course.id}`}
                className="flex h-[200px] w-full flex-col justify-between rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-5 shadow-sm transition hover:shadow-md"
              >
                <div>
                  <h2 className="text-lg font-bold text-[#111111]">{course.title}</h2>
                  <p className="mt-1 line-clamp-2 text-sm text-[#5B5342]">
                    {course.description || 'No description'}
                  </p>
                  <p className="mt-2 text-xs text-[#5B5342]">
                    Instructor: {course.profiles?.full_name || '—'}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      isEnrolled
                        ? 'bg-[#355E3B] text-white'
                        : 'bg-[#FBF3C9] text-[#111111]'
                    }`}
                  >
                    {isEnrolled ? 'Enrolled' : 'Open'}
                  </span>
                  <span className="text-sm text-[#355E3B]">View Course →</span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}