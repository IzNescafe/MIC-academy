import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'

export async function DELETE() {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const adminClient = createAdminClient()

  await adminClient.from('github_tokens').delete().eq('user_id', user.id)
  await adminClient.from('github_accounts').delete().eq('user_id', user.id)

  return NextResponse.json({ success: true })
}