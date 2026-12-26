import { unstable_noStore as noStore } from 'next/cache'
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function getCurrentUser() {
  noStore()
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const adminClient = createAdminClient()
  const { data: profile } = await adminClient
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!profile) return null

  const { data: role } = await adminClient
    .from('roles')
    .select('name')
    .eq('id', profile.role_id)
    .single()

  return { ...profile, roles: role }
}

export async function requireUser() {
  noStore()
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  return user
}

export async function requireRole(allowedRoles: string[]) {
  noStore()
  const user = await requireUser()
  const roleName = user.roles?.name
  if (!roleName || !allowedRoles.includes(roleName)) {
    redirect('/dashboard')
  }
  return user
}