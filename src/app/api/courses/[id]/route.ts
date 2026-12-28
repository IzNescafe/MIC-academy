import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const adminClient = createAdminClient()

  const { data: course, error } = await adminClient
    .from('courses')
    .select('*, clubs(name, slug), profiles(full_name)')
    .eq('id', id)
    .single()

  if (error || !course) return NextResponse.json({ error: 'Course not found' }, { status: 404 })

  const { data: lectures } = await adminClient
    .from('lectures')
    .select('*')
    .eq('course_id', id)
    .order('sequence', { ascending: true })

  const { data: assignments } = await adminClient
    .from('assignments')
    .select('*')
    .eq('course_id', id)
    .order('created_at', { ascending: false })

  return NextResponse.json({ ...course, lectures: lectures ?? [], assignments: assignments ?? [] })
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const adminClient = createAdminClient()

  const { data: course } = await adminClient
    .from('courses')
    .select('instructor_id')
    .eq('id', id)
    .single()

  const roleName = user.roles?.name
  const isInstructor = course?.instructor_id === user.id
  const isAdmin = roleName === 'admin'

  if (!isInstructor && !isAdmin) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const body = await request.json()

  const { data, error } = await adminClient
    .from('courses')
    .update({
      title: body.title,
      slug: body.slug,
      description: body.description,
      thumbnail_url: body.thumbnail_url || null,
      is_published: body.is_published,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const adminClient = createAdminClient()

  const { data: course } = await adminClient
    .from('courses')
    .select('instructor_id, club_id')
    .eq('id', id)
    .single()

  const roleName = user.roles?.name
  const isInstructor = course?.instructor_id === user.id
  const isAdmin = roleName === 'admin'

  if (!isInstructor && !isAdmin) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { error } = await adminClient
    .from('courses')
    .update({ is_published: false })
    .eq('id', id)

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}