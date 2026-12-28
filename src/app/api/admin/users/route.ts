import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'

export async function GET() {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const roleName = user.roles?.name
  if (!['admin', 'club_leader'].includes(roleName ?? '')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const adminClient = createAdminClient()

  const { data: roles } = await adminClient
    .from('roles')
    .select('id, name')
    .in('name', [
      'student',
      'club_leader',
      'vice_leader',
      'technical_coordinator',
      'event_coordinator',
    ])

  const { data: profiles } = await adminClient
    .from('profiles')
    .select('id, full_name, email, role_id, is_active, created_at, roles(name)')
    .order('created_at', { ascending: false })

  return NextResponse.json({ roles: roles ?? [], profiles: profiles ?? [] })
}

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const roleName = user.roles?.name
  if (!['admin', 'club_leader'].includes(roleName ?? '')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const body = await request.json()
  const adminClient = createAdminClient()

  const { data: authData, error: authError } = await adminClient.auth.admin.createUser({
    email: body.email,
    password: body.password,
    email_confirm: true,
    user_metadata: {
      full_name: body.full_name,
      roll_number: body.roll_number || null,
    },
  })

  if (authError) {
    return NextResponse.json({ error: authError.message }, { status: 400 })
  }

  if (body.role_id) {
    await adminClient
      .from('profiles')
      .update({ role_id: body.role_id })
      .eq('id', authData.user.id)
  }

  return NextResponse.json({ user: authData.user }, { status: 201 })
}