import { NextResponse } from 'next/server'
import { createClient, createAdminClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  console.log('[api/profile] user:', user?.id ?? 'null', 'error:', error?.message ?? 'none')

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized', debug: error?.message }, { status: 401 })
  }

  const adminClient = createAdminClient()
  const { data: profile } = await adminClient
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  console.log('[api/profile] profile:', profile?.id ?? 'null')

  return NextResponse.json(profile)
}