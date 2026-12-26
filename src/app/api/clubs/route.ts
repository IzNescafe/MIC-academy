import { NextResponse } from 'next/server'
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'

export async function GET() {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const adminClient = createAdminClient()
  const { data: clubs, error } = await adminClient
    .from('clubs')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[api/clubs] GET error:', error.message)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  return NextResponse.json(clubs ?? [])
}

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const roleName = user.roles?.name
  if (!roleName || !['admin', 'club_leader'].includes(roleName)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const body = await request.json()
  const adminClient = createAdminClient()
  const { data, error } = await adminClient
    .from('clubs')
    .insert({
      name: body.name,
      slug: body.slug,
      description: body.description,
      created_by: user.id,
    })
    .select()
    .single()

  if (error) {
    console.error('[api/clubs] POST error:', error.message)
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
  return NextResponse.json(data, { status: 201 })
}