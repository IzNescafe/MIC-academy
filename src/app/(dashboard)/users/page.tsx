import Link from 'next/link'
import { requireUser } from '@/lib/auth/get-user'
import { createAdminClient } from '@/lib/supabase/server'

type UserRoleField = { name: string } | { name: string }[] | null

type ProfileRow = {
  id: string
  full_name: string
  email: string
  roll_number: string | null
  is_active: boolean
  created_at: string
  roles: UserRoleField
}

function getRoleName(roles: UserRoleField): string {
  if (!roles) return '—'
  if (Array.isArray(roles)) return roles[0]?.name ?? '—'
  return roles.name ?? '—'
}

export default async function UsersPage() {
  const user = await requireUser()
  const roleField = user.roles as unknown as UserRoleField
  const roleName = getRoleName(roleField)
  const canAccess = ['admin', 'club_leader'].includes(roleName)

  if (!canAccess) {
    return (
      <div className="mx-auto max-w-[1080px] p-6">
        <div className="rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6 text-center">
          <p className="text-sm text-[#DC2626]">
            You do not have permission to view users.
          </p>
        </div>
      </div>
    )
  }

  const adminClient = createAdminClient()
  const { data: profiles } = await adminClient
    .from('profiles')
    .select('id, full_name, email, roll_number, is_active, created_at, roles(name)')
    .order('created_at', { ascending: false })

  const userList = (profiles ?? []) as ProfileRow[]

  return (
    <div className="mx-auto max-w-[1080px] p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[24px] font-bold text-[#111111]">Users</h1>
          <p className="mt-1 text-[14px] text-[#5B5342]">
            Manage user accounts ({userList.length})
          </p>
        </div>

        <div className="flex gap-2">
          <Link
            href="/users/bulk"
            className="rounded-md bg-[#D4C7A9] px-4 py-2 text-[14px] text-[#111111]"
          >
            + Bulk Create
          </Link>
          <Link
            href="/users/new"
            className="rounded-md bg-[#355E3B] px-4 py-2 text-[14px] text-[#F4F3EF]"
          >
            + New User
          </Link>
        </div>
      </div>

      {userList.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#D6C6A8] bg-[#FAF6E8] p-8 text-center">
          <p className="text-[14px] text-[#5B5342]">No users yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {userList.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between rounded-md border border-[#D6C6A8] bg-white px-4 py-3"
            >
              <div>
                <p className="text-[14px] font-medium text-[#111111]">
                  {p.full_name}
                </p>
                <p className="text-[12px] text-[#5B5342]">{p.email}</p>
                {p.roll_number && (
                  <p className="text-[12px] text-[#5B5342]">{p.roll_number}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#D4C7A9] px-2 py-0.5 text-[12px] text-[#111111]">
                  {getRoleName(p.roles).replace(/_/g, ' ')}
                </span>
                {!p.is_active && (
                  <span className="rounded-full bg-[#DC2626] px-2 py-0.5 text-[12px] text-white">
                    Inactive
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}