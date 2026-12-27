import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const adminClient = createAdminClient()

  const { data: club, error } = await adminClient
    .from('clubs')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !club) return NextResponse.json({ error: 'Club not found' }, { status: 404 })

  const { data: members } = await adminClient
    .from('club_members')
    .select('*, profiles(id, full_name, email, avatar_url), roles(name)')
    .eq('club_id', id)
    .eq('is_active', true)

  return NextResponse.json({ ...club, members: members ?? [] })
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const roleName = user.roles?.name
  if (!roleName || !['admin', 'club_leader', 'vice_leader'].includes(roleName)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { id } = await params
  const body = await request.json()
  const adminClient = createAdminClient()

  const { data, error } = await adminClient
    .from('clubs')
    .update({
      name: body.name,
      slug: body.slug,
      description: body.description,
      logo_url: body.logo_url || null,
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

  const roleName = user.roles?.name
  if (!roleName || !['admin', 'club_leader'].includes(roleName)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { id } = await params
  const adminClient = createAdminClient()

  const { error } = await adminClient
    .from('clubs')
    .update({ is_active: false })
    .eq('id', id)

  if (error) return NextResponse.json({ error: error.message }, { status: 400 })
  return NextResponse.json({ success: true })
}