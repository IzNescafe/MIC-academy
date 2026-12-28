import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'
import { submissionSchema } from '@/lib/validations/submission'

export async function GET(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const assignmentId = searchParams.get('assignment_id')

  const adminClient = createAdminClient()
  let query = adminClient
    .from('submissions')
    .select('*, profiles(full_name, email)')
    .order('submitted_at', { ascending: false })

  if (assignmentId) query = query.eq('assignment_id', assignmentId)

  // Students see only their own submissions
  const roleName = user.roles?.name
  if (roleName === 'student') {
    query = query.eq('student_id', user.id)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data ?? [])
}

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const parsed = submissionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })
  }

  const adminClient = createAdminClient()
  const { data, error } = await adminClient
    .from('submissions')
    .insert({
      assignment_id: parsed.data.assignment_id,
      student_id: user.id,
      repo_url: parsed.data.repo_url || null,
      file_url: body.file_url || null,
      status: 'submitted',
    })
    .select()
    .single()

  if (error) {
    console.error('[api/submissions] POST error:', error.message)
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
  return NextResponse.json(data, { status: 201 })
}