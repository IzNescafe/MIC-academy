import Link from 'next/link'
import { notFound } from 'next/navigation'
import { requireUser } from '@/lib/auth/get-user'
import { createAdminClient } from '@/lib/supabase/server'
import type { ClubMember, Role, Profile } from '@/types/database'

type MemberWithProfile = ClubMember & {
  profiles: Pick<Profile, 'id' | 'full_name' | 'email'> | null
  roles: Pick<Role, 'name'> | null
}

export default async function ClubDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser()
  const { id } = await params
  const adminClient = createAdminClient()

  const { data: club } = await adminClient
    .from('clubs')
    .select('*')
    .eq('id', id)
    .single()

  if (!club) notFound()

  const { data: members } = await adminClient
    .from('club_members')
    .select('*, profiles(id, full_name, email), roles(name)')
    .eq('club_id', id)
    .eq('is_active', true)

  const memberList = (members ?? []) as MemberWithProfile[]

  return (
    <div>
      <div className="mb-6">
        <Link href="/clubs" className="text-sm text-[#355E3B]">← Back to Clubs</Link>
        <h1 className="mt-2 text-2xl font-bold text-[#111111]">{club.name}</h1>
        <p className="mt-1 text-sm text-[#5B5342]">{club.description || 'No description'}</p>
      </div>

      <div className="rounded-xl border border-[#D6C6A8] bg-card-gradient p-5">
        <h2 className="mb-4 text-lg font-bold text-[#111111]">Members ({memberList.length})</h2>
        {memberList.length === 0 ? (
          <p className="text-sm text-[#5B5342]">No members yet.</p>
        ) : (
          <div className="space-y-2">
            {memberList.map((m) => (
              <div key={m.id} className="flex items-center justify-between rounded-md border border-[#D6C6A8] px-3 py-2">
                <div>
                  <p className="text-sm font-medium text-[#111111]">{m.profiles?.full_name}</p>
                  <p className="text-xs text-[#5B5342]">{m.profiles?.email}</p>
                </div>
                <span className="rounded-full bg-[#D4C7A9] px-2 py-0.5 text-xs text-[#111111]">
                  {m.roles?.name?.replace(/_/g, ' ')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}