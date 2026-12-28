import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'
import { submissionSchema } from '@/lib/validations/submission'

export async function GET(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const assignmentId = searchParams.get('assignment_id')

  const adminClient = createAdminClient()
  let query = adminClient
    .from('submissions')
    .select('*, profiles(full_name, email)')
    .order('submitted_at', { ascending: false })

  if (assignmentId) query = query.eq('assignment_id', assignmentId)

  // Students see only their own submissions
  const roleName = user.roles?.name
  if (roleName === 'student') {
    query = query.eq('student_id', user.id)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data ?? [])
}

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const parsed = submissionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 })
  }

  const adminClient = createAdminClient()

  // Fetch assignment to check requires_github
  const { data: assignment } = await adminClient
    .from('assignments')
    .select('requires_github, course_id')
    .eq('id', parsed.data.assignment_id)
    .single()

  if (!assignment) {
    return NextResponse.json({ error: 'Assignment not found' }, { status: 404 })
  }

  // Repository validation if requires_github
if (assignment.requires_github) {
  const repoUrl = parsed.data.repo_url || ''
  if (!repoUrl) {
    return NextResponse.json({ error: 'Repository URL is required for this assignment' }, { status: 400 })
  }

  // Validate GitHub URL format
  const repoMatch = repoUrl.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/?$/)
  if (!repoMatch) {
    return NextResponse.json({ error: 'Invalid GitHub repository URL' }, { status: 400 })
  }

  const [, owner, repo] = repoMatch

  // Get user's GitHub account + token
  const { data: ghAccount } = await adminClient
    .from('github_accounts')
    .select('github_username')
    .eq('user_id', user.id)
    .single()

  if (!ghAccount) {
    return NextResponse.json({ error: 'GitHub account not connected' }, { status: 400 })
  }

  // ✅ Check 1: Repo owner must be the student's GitHub username
  if (ghAccount.github_username.toLowerCase() !== owner.toLowerCase()) {
    return NextResponse.json(
      { error: 'Repository must belong to your connected GitHub account' },
      { status: 400 }
    )
  }

  // Get token
  const { data: tokenRow } = await adminClient
    .from('github_tokens')
    .select('access_token')
    .eq('user_id', user.id)
    .single()

  if (!tokenRow) {
    return NextResponse.json({ error: 'GitHub token missing' }, { status: 400 })
  }

  // ✅ Check 2: Verify repo exists and is accessible via GitHub API
  const ghRes = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: {
      Authorization: `Bearer ${tokenRow.access_token}`,
      Accept: 'application/vnd.github+json',
    },
  })

  if (!ghRes.ok) {
    return NextResponse.json({ error: 'Repository not found or access denied' }, { status: 400 })
  }
}

  const { data, error } = await adminClient
    .from('submissions')
    .insert({
      assignment_id: parsed.data.assignment_id,
      student_id: user.id,
      repo_url: parsed.data.repo_url || null,
      file_url: body.file_url || null,
      file_urls: body.file_urls || [],
      status: 'submitted',
    })
    .select()
    .single()

  if (error) {
    console.error('[api/submissions] POST error:', error.message)
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
  return NextResponse.json(data, { status: 201 })
}