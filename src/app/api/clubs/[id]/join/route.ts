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

  // Check if already a member
  const { data: existing } = await adminClient
    .from('club_members')
    .select('id')
    .eq('club_id', id)
    .eq('user_id', user.id)
    .single()

  if (existing) {
    return NextResponse.json({ error: 'Already a member' }, { status: 409 })
  }

  // Get student role id
  const { data: role } = await adminClient
    .from('roles')
    .select('id')
    .eq('name', 'student')
    .single()

  const { data, error } = await adminClient
    .from('club_members')
    .insert({
      club_id: id,
      user_id: user.id,
      role_id: role?.id,
      is_active: true,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json(data, { status: 201 })
}