import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'

export async function GET() {
  const adminClient = createAdminClient()
  const { data, error } = await adminClient.from('profiles').select('*').limit(1)
  return NextResponse.json({ data, error: error?.message })
}