import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const adminClient = createAdminClient()

  // Fetch course
  const { data: course } = await adminClient
    .from('courses')
    .select('id, is_published, club_id')
    .eq('id', id)
    .single()

  if (!course) return NextResponse.json({ error: 'Course not found' }, { status: 404 })
  if (!course.is_published) {
    return NextResponse.json({ error: 'Course is not published' }, { status: 400 })
  }

  // ✅ Club Membership check
  const { data: membership } = await adminClient
    .from('club_members')
    .select('id')
    .eq('club_id', course.club_id)
    .eq('user_id', user.id)
    .eq('is_active', true)
    .single()

  if (!membership) {
    return NextResponse.json(
      { error: 'You must join the club first' },
      { status: 403 }
    )
  }

  const { data, error } = await adminClient
    .from('course_enrollments')
    .insert({ course_id: id, student_id: user.id })
    .select()
    .single()

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json({ error: 'Already enrolled' }, { status: 409 })
    }
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json(data, { status: 201 })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const adminClient = createAdminClient()

  const { error } = await adminClient
    .from('course_enrollments')
    .delete()
    .eq('course_id', id)
    .eq('student_id', user.id)

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}