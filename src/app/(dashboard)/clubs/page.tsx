import Link from 'next/link'
import { requireUser } from '@/lib/auth/get-user'
import { createAdminClient } from '@/lib/supabase/server'
import type { Club } from '@/types/database'

export default async function ClubsPage() {
  const user = await requireUser()
  const adminClient = createAdminClient()

  const { data: clubs } = await adminClient
    .from('clubs')
    .select('*, club_members(count)')
    .eq('is_active', true)
    .eq('club_members.is_active', true)
    .order('created_at', { ascending: false })

  const clubList = (clubs ?? []) as Array<Club & { club_members: Array<{ count: number }> }>
  const canCreate = ['admin', 'club_leader'].includes(user.roles?.name ?? '')

  return (
    <div>
      {/* Header with Search + Filter + New Club button */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <h1 className="mr-auto text-2xl font-bold text-[#111111]">Clubs</h1>

        <input
          type="text"
          placeholder="Search clubs..."
          className="h-10 w-[360px] rounded-md border border-[#D6C6A8] bg-[#FAF6E8] px-3 text-sm"
        />

        <select className="h-10 w-[160px] rounded-md border border-[#D6C6A8] bg-[#FAF6E8] px-2 text-sm">
          <option>All Categories</option>
          <option>Software Development</option>
          <option>UI/UX Design</option>
          <option>Cybersecurity</option>
          <option>Embedded & IoT</option>
          <option>Game Development</option>
        </select>

        {canCreate && (
          <Link
            href="/clubs/new"
            className="flex h-10 w-[160px] items-center justify-center rounded-md bg-button-gradient text-sm font-medium text-white shadow-sm"
          >
            + New Club
          </Link>
        )}
      </div>

      {clubList.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#D6C6A8] bg-card-gradient p-8 text-center">
          <p className="text-sm text-[#5B5342]">No clubs yet. Create the first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {clubList.map((club) => (
            <Link
              key={club.id}
              href={`/clubs/${club.id}`}
              className="flex h-[180px] w-full flex-col justify-between rounded-xl border border-[#D6C6A8] bg-card-gradient p-5 shadow-sm transition hover:shadow-md"
            >
              <div>
                <h2 className="text-lg font-bold text-[#111111]">{club.name}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-[#5B5342]">
                  {club.description || 'No description'}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#D4C7A9] px-2 py-0.5 text-xs text-[#111111]">
                  {club.club_members?.[0]?.count ?? 0} members
                </span>
                <span className="text-sm text-[#355E3B]">View Details →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}