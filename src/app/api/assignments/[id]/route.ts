import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const body = await request.json()
  const adminClient = createAdminClient()

  const { data: assignment } = await adminClient.from('assignments').select('course_id').eq('id', id).single()
  const { data: course } = await adminClient.from('courses').select('instructor_id').eq('id', assignment?.course_id).single()

  const roleName = user.roles?.name
  const canEdit = course?.instructor_id === user.id || roleName === 'admin'
  if (!canEdit) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const { data, error } = await adminClient
    .from('assignments')
    .update({
      title: body.title,
      description: body.description,
      instructions: body.instructions,
      due_date: body.due_date || null,
      max_score: body.max_score ?? null,
      requires_github: body.requires_github,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data)
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const adminClient = createAdminClient()

  const { data: assignment } = await adminClient.from('assignments').select('course_id').eq('id', id).single()
  const { data: course } = await adminClient.from('courses').select('instructor_id').eq('id', assignment?.course_id).single()

  const roleName = user.roles?.name
  const canEdit = course?.instructor_id === user.id || roleName === 'admin'
  if (!canEdit) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const { error } = await adminClient.from('assignments').delete().eq('id', id)
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}