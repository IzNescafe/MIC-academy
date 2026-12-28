import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'

export async function GET() {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const adminClient = createAdminClient()
  const { data } = await adminClient
    .from('github_accounts')
    .select('github_username, github_user_id, connected_at')
    .eq('user_id', user.id)
    .single()

  return NextResponse.json(data ?? null)
}