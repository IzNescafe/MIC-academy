import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const error = searchParams.get('error')

  if (error) {
    return NextResponse.redirect(new URL('/github?error=access_denied', request.url))
  }

  if (!code || !state) {
    return NextResponse.redirect(new URL('/github?error=missing_params', request.url))
  }

  // Verify state cookie
  const cookieState = request.headers.get('cookie')?.match(/github_oauth_state=([^;]+)/)?.[1]
  if (cookieState !== state) {
    return NextResponse.redirect(new URL('/github?error=state_mismatch', request.url))
  }

  const user = await getCurrentUser()
  if (!user) return NextResponse.redirect(new URL('/login', request.url))

  // Exchange code for access token
  const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
    }),
  })

  const tokenData = await tokenRes.json()
  if (!tokenData.access_token) {
    return NextResponse.redirect(new URL('/github?error=token_exchange_failed', request.url))
  }

  // Fetch GitHub user info
  const ghUserRes = await fetch('https://api.github.com/user', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  })
  const ghUser = await ghUserRes.json()

  if (!ghUser.id) {
    return NextResponse.redirect(new URL('/github?error=user_fetch_failed', request.url))
  }

  const adminClient = createAdminClient()

  // Upsert github_accounts
  await adminClient
    .from('github_accounts')
    .upsert({
      user_id: user.id,
      github_username: ghUser.login,
      github_user_id: String(ghUser.id),
      token_scopes: tokenData.scope?.split(',') ?? [],
      connected_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id' })

  // Store token in github_tokens (service role only)
  await adminClient
    .from('github_tokens')
    .upsert({
      user_id: user.id,
      access_token: tokenData.access_token,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id' })

  const response = NextResponse.redirect(new URL('/github?connected=true', request.url))
  response.cookies.delete('github_oauth_state')
  return response
}