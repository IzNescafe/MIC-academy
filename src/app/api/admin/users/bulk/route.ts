import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getCurrentUser } from '@/lib/auth/get-user'

type BulkUserInput = {
  full_name: string
  roll_number?: string
  role_id: string
}

type CreatedUser = {
  full_name: string
  email: string
  password: string
  role: string
  roll_number: string | null
}

function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .trim()
}

export async function POST(request: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const roleName = user.roles?.name
  if (!['admin', 'club_leader'].includes(roleName ?? '')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const body = await request.json()
  const users: BulkUserInput[] = body.users ?? []

  if (!Array.isArray(users) || users.length === 0) {
    return NextResponse.json({ error: 'No users provided' }, { status: 400 })
  }

  const adminClient = createAdminClient()

  // Fetch role names for display
  const { data: roles } = await adminClient.from('roles').select('id, name')
  const roleMap = new Map((roles ?? []).map((r) => [r.id, r.name]))

  const created: CreatedUser[] = []
  const errors: Array<{ full_name: string; error: string }> = []

  for (const u of users) {
    const fullName = u.full_name.trim()
    if (!fullName) continue

    const slug = slugifyName(fullName)
    if (!slug) {
      errors.push({ full_name: fullName, error: 'Invalid name' })
      continue
    }

    // Find unique email: slug@mic.edu.mm, slug1@mic.edu.mm, slug2@mic.edu.mm ...
    let email = `${slug}@mic.edu.mm`
    let counter = 1

    // Check auth.users for existing email
    for (let attempt = 0; attempt < 100; attempt++) {
      const { data: existing } = await adminClient
        .from('profiles')
        .select('id')
        .eq('email', email)
        .maybeSingle()

      if (!existing) break

      email = `${slug}${counter}@mic.edu.mm`
      counter++
    }

    // Generate password
    const password = crypto.randomUUID().slice(0, 12)

    // Create auth user
    const { data: authData, error: authError } = await adminClient.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: fullName,
        roll_number: u.roll_number || null,
      },
    })

    if (authError) {
      errors.push({ full_name: fullName, error: authError.message })
      continue
    }

    // Update profile role + roll number
    await adminClient
      .from('profiles')
      .update({
        role_id: u.role_id,
        roll_number: u.roll_number || null,
      })
      .eq('id', authData.user.id)

    created.push({
      full_name: fullName,
      email,
      password,
      role: roleMap.get(u.role_id) ?? 'student',
      roll_number: u.roll_number || null,
    })
  }

  return NextResponse.json({ created, errors }, { status: 201 })
}