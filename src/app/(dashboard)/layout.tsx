import { Suspense } from 'react'
import { requireUser } from '@/lib/auth/get-user'
import Link from 'next/link'
import { signOut } from '@/lib/auth/actions'

async function DashboardShell({ children }: { children: React.ReactNode }) {
  const user = await requireUser()
  const roleName = user.roles?.name || 'student'

  const navItems: Record<string, string[]> = {
    admin: ['Dashboard', 'Clubs', 'Courses', 'Assignments', 'GitHub', 'Progress', 'Knowledge', 'Users', 'Settings'],
    club_leader: ['Dashboard', 'Clubs', 'Courses', 'Assignments', 'GitHub', 'Progress', 'Knowledge'],
    vice_leader: ['Dashboard', 'Clubs', 'Courses', 'Assignments', 'GitHub', 'Progress', 'Knowledge'],
    technical_coordinator: ['Dashboard', 'Clubs', 'Courses', 'Assignments', 'GitHub', 'Progress', 'Knowledge'],
    event_coordinator: ['Dashboard', 'Clubs', 'Courses', 'Assignments', 'GitHub', 'Progress', 'Knowledge'],
    student: ['Dashboard', 'Clubs', 'Courses', 'Assignments', 'GitHub', 'Progress', 'Knowledge', 'My Enrollments'],
  }

  const items = navItems[roleName] || navItems.student

  return (
    <div className="flex min-h-screen bg-page-gradient">
      <aside className="flex w-60 flex-col bg-sidebar-gradient p-4 text-[#F4F3EF]">
        <h2 className="mb-6 text-lg font-bold">MIC Academy</h2>
        <nav className="flex-1 space-y-1">
          {items.map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="block rounded-md px-3 py-2 text-sm transition-colors hover:bg-[#355E3B]"
            >
              {item}
            </Link>
          ))}
        </nav>
        <form action={signOut} className="mt-4 border-t border-[#5B5342] pt-4">
          <button type="submit" className="w-full rounded-md px-3 py-2 text-left text-sm text-[#D4C7A9] hover:bg-[#355E3B]">
            Logout
          </button>
        </form>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-[#D6C6A8] bg-[#FAF6E8]/80 px-6 py-3 backdrop-blur-sm">
          <span className="text-sm font-medium text-[#111111]">Dashboard</span>
          <div className="flex items-center gap-3">
            <span className="text-sm text-[#5B5342]">{user.full_name}</span>
            <span className="rounded-full bg-[#3E3A32] px-3 py-1 text-xs text-[#F4F3EF]">
              {roleName.replace(/_/g, ' ')}
            </span>
          </div>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-page-gradient">Loading…</div>}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  )
}