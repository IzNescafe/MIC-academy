import Link from 'next/link'
import { notFound } from 'next/navigation'
import { requireUser } from '@/lib/auth/get-user'
import { createAdminClient } from '@/lib/supabase/server'
import { MemberManager } from './member-manager'
import { JoinClubButton } from './join-club-button'
import type { Club, ClubMember, Profile, Role } from '@/types/database'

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

  const { data: roles } = await adminClient
    .from('roles')
    .select('id, name')
    .in('name', ['club_leader', 'vice_leader', 'technical_coordinator', 'event_coordinator'])

  const { data: membership } = await adminClient
    .from('club_members')
    .select('id')
    .eq('club_id', id)
    .eq('user_id', user.id)
    .eq('is_active', true)
    .single()

  const isMember = !!membership
  const memberList = (members ?? []) as MemberWithProfile[]
  const roleOptions = roles ?? []

  const canManage = ['admin', 'club_leader', 'vice_leader'].includes(user.roles?.name ?? '')

  return (
    <div className="mx-auto max-w-[1080px] p-6">
      <div className="mb-6">
        <Link href="/clubs" className="text-[14px] text-[#355E3B]">
          ← Back to Clubs
        </Link>
        <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-[24px] font-bold text-[#111111]">{club.name}</h1>
            <p className="mt-1 text-[14px] text-[#5B5342]">
              {club.description || 'No description'}
            </p>
          </div>

          {user.roles?.name === 'student' && !isMember && (
            <JoinClubButton clubId={id} />
          )}
        </div>
      </div>

      <MemberManager
        clubId={id}
        initialMembers={memberList}
        roleOptions={roleOptions}
        canManage={canManage}
      />
    </div>
  )
}