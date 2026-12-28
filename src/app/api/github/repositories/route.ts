import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'

export async function GET() {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const adminClient = createAdminClient()

  // Get token from github_tokens
  const { data: tokenRow } = await adminClient
    .from('github_tokens')
    .select('access_token')
    .eq('user_id', user.id)
    .single()

  if (!tokenRow) {
    return NextResponse.json({ error: 'GitHub not connected' }, { status: 400 })
  }

  // Fetch repos from GitHub API
  const res = await fetch('https://api.github.com/user/repos?sort=updated&per_page=50', {
    headers: {
      Authorization: `Bearer ${tokenRow.access_token}`,
      Accept: 'application/vnd.github+json',
    },
  })

  if (!res.ok) {
    return NextResponse.json({ error: 'GitHub API error' }, { status: 500 })
  }

  const repos = await res.json()

  return NextResponse.json(
    repos.map((r: { id: number; name: string; full_name: string; html_url: string; private: boolean; updated_at: string }) => ({
      id: r.id,
      name: r.name,
      full_name: r.full_name,
      url: r.html_url,
      private: r.private,
      updated_at: r.updated_at,
    }))
  )
}