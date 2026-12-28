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

  const { data: members, error } = await adminClient
    .from('club_members')
    .select('*, profiles(id, full_name, email), roles(name)')
    .eq('club_id', id)
    .eq('is_active', true)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(members ?? [])
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const roleName = user.roles?.name
  if (!['admin', 'club_leader', 'vice_leader'].includes(roleName ?? '')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { id } = await params
  const body = await request.json()
  const adminClient = createAdminClient()

  // Resolve user_id from email if provided
  let userId: string | undefined = body.user_id
  if (!userId && body.email) {
    const { data: profile } = await adminClient
      .from('profiles')
      .select('id')
      .eq('email', body.email)
      .single()
    if (!profile) {
      return NextResponse.json({ error: 'User not found with that email' }, { status: 404 })
    }
    userId = profile.id
  }

  if (!userId) {
    return NextResponse.json({ error: 'user_id or email is required' }, { status: 400 })
  }

  const { data, error } = await adminClient
    .from('club_members')
    .insert({
      club_id: id,
      user_id: userId,
      role_id: body.role_id,
      is_active: true,
    })
    .select()
    .single()

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json({ error: 'User is already a member of this club' }, { status: 409 })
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

  const roleName = user.roles?.name
  if (!['admin', 'club_leader', 'vice_leader'].includes(roleName ?? '')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { id } = await params
  const { searchParams } = new URL(request.url)
  const memberId = searchParams.get('member_id')

  if (!memberId) {
    return NextResponse.json({ error: 'member_id is required' }, { status: 400 })
  }

  const adminClient = createAdminClient()
  const { error } = await adminClient
    .from('club_members')
    .update({ is_active: false })
    .eq('club_id', id)
    .eq('id', memberId)

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}