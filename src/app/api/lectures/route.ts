import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'
import { lectureSchema } from '@/lib/validations/lecture'

export async function GET(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const courseId = searchParams.get('course_id')

  const adminClient = createAdminClient()
  let query = adminClient.from('lectures').select('*').order('sequence', { ascending: true })
  if (courseId) query = query.eq('course_id', courseId)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data ?? [])
}

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const parsed = lectureSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })
  }

  const adminClient = createAdminClient()
  const { data: course } = await adminClient
    .from('courses')
    .select('instructor_id')
    .eq('id', parsed.data.course_id)
    .single()

  const roleName = user.roles?.name
  const isInstructor = course?.instructor_id === user.id
  const isAdmin = roleName === 'admin'
  const isClubLeader = ['club_leader', 'vice_leader', 'technical_coordinator'].includes(roleName ?? '')

  if (!isInstructor && !isAdmin && !isClubLeader) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

const { data, error } = await adminClient
  .from('lectures')
  .insert({
    course_id: parsed.data.course_id,
    title: parsed.data.title,
    description: parsed.data.description,
    sequence: parsed.data.sequence,
    video_url: parsed.data.video_url || null,
    file_url: body.file_url || null,
    file_urls: body.file_urls || [],
    file_type: body.file_type || null,
    max_files: body.max_files ?? 1,
  })
  .select()
  .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}