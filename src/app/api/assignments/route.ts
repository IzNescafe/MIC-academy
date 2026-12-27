import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'
import { assignmentSchema } from '@/lib/validations/assignment'

export async function GET(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const courseId = searchParams.get('course_id')

  const adminClient = createAdminClient()
  let query = adminClient.from('assignments').select('*').order('created_at', { ascending: false })
  if (courseId) query = query.eq('course_id', courseId)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data ?? [])
}

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const parsed = assignmentSchema.safeParse(body)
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
  .from('assignments')
  .insert({
    course_id: parsed.data.course_id,
    title: parsed.data.title,
    description: parsed.data.description,
    instructions: parsed.data.instructions,
    due_date: parsed.data.due_date || null,
    max_score: parsed.data.max_score ?? null,
    requires_github: parsed.data.requires_github,
    file_url: body.file_url || null,
    file_urls: body.file_urls || [],
    max_files: body.max_files ?? 1,
  })
  .select()
  .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}