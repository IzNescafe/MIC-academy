import { Suspense } from 'react'
import Link from 'next/link'
import { signOut } from '@/lib/auth/actions'
import { requireUser } from '@/lib/auth/get-user'
import {
  LayoutDashboard,
  Users,
  BookOpen,
  ClipboardList,
  Code2,
  TrendingUp,
  BookMarked,
  UserCog,
  Settings,
  GraduationCap,
} from 'lucide-react'

type NavItem = {
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

async function DashboardShell({ children }: { children: React.ReactNode }) {
  const user = await requireUser()

  // roles join returns an array in Supabase; handle both array and object
  const rolesField = user.roles as unknown as { name: string } | { name: string }[] | null
  const roleName = Array.isArray(rolesField)
    ? rolesField[0]?.name ?? 'student'
    : rolesField?.name ?? 'student'

  const navMap: Record<string, NavItem[]> = {
    admin: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Clubs', href: '/clubs', icon: Users },
      { label: 'Courses', href: '/courses', icon: BookOpen },
      { label: 'Assignments', href: '/assignments', icon: ClipboardList },
      { label: 'GitHub', href: '/github', icon: Code2 },
      { label: 'Progress', href: '/progress', icon: TrendingUp },
      { label: 'Knowledge', href: '/knowledge', icon: BookMarked },
      { label: 'Users', href: '/users', icon: UserCog },
      { label: 'Settings', href: '/settings', icon: Settings },
    ],
    club_leader: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Clubs', href: '/clubs', icon: Users },
      { label: 'Courses', href: '/courses', icon: BookOpen },
      { label: 'Assignments', href: '/assignments', icon: ClipboardList },
      { label: 'GitHub', href: '/github', icon: Code2 },
      { label: 'Progress', href: '/progress', icon: TrendingUp },
      { label: 'Knowledge', href: '/knowledge', icon: BookMarked },
      { label: 'Users', href: '/users', icon: UserCog },
    ],
    vice_leader: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Clubs', href: '/clubs', icon: Users },
      { label: 'Courses', href: '/courses', icon: BookOpen },
      { label: 'Assignments', href: '/assignments', icon: ClipboardList },
      { label: 'GitHub', href: '/github', icon: Code2 },
      { label: 'Progress', href: '/progress', icon: TrendingUp },
      { label: 'Knowledge', href: '/knowledge', icon: BookMarked },
    ],
    technical_coordinator: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Clubs', href: '/clubs', icon: Users },
      { label: 'Courses', href: '/courses', icon: BookOpen },
      { label: 'Assignments', href: '/assignments', icon: ClipboardList },
      { label: 'GitHub', href: '/github', icon: Code2 },
      { label: 'Progress', href: '/progress', icon: TrendingUp },
      { label: 'Knowledge', href: '/knowledge', icon: BookMarked },
    ],
    event_coordinator: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Clubs', href: '/clubs', icon: Users },
      { label: 'Courses', href: '/courses', icon: BookOpen },
      { label: 'Assignments', href: '/assignments', icon: ClipboardList },
      { label: 'GitHub', href: '/github', icon: Code2 },
      { label: 'Progress', href: '/progress', icon: TrendingUp },
      { label: 'Knowledge', href: '/knowledge', icon: BookMarked },
    ],
    student: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Clubs', href: '/clubs', icon: Users },
      { label: 'Courses', href: '/courses', icon: BookOpen },
      { label: 'Assignments', href: '/assignments', icon: ClipboardList },
      { label: 'GitHub', href: '/github', icon: Code2 },
      { label: 'Progress', href: '/progress', icon: TrendingUp },
      { label: 'Knowledge', href: '/knowledge', icon: BookMarked },
      { label: 'My Enrollments', href: '/my-enrollments', icon: GraduationCap },
    ],
  }

  const navItems = navMap[roleName] ?? navMap.student
  const badgeColor = roleName === 'admin' ? 'bg-[#3E3A32]' : 'bg-[#9BA6AE]'

  return (
    <div className="flex min-h-screen bg-page-gradient">
      <aside className="flex w-60 flex-col bg-sidebar-gradient p-4 text-[#F4F3EF]">
        <h2 className="mb-6 px-3 text-lg font-bold">MIC Academy</h2>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-[#355E3B]/60"
              >
                <Icon className="h-5 w-5 shrink-0 text-[#D4C7A9] group-hover:text-white" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <form action={signOut} className="mt-4 border-t border-[#5B5342] pt-4">
          <button
            type="submit"
            className="w-full rounded-md px-3 py-2 text-left text-sm text-[#D4C7A9] transition hover:bg-[#355E3B]"
          >
            Logout
          </button>
        </form>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-[#D6C6A8] bg-[#FAF6E8]/80 px-6 py-3 backdrop-blur-sm">
          <span className="text-sm font-medium text-[#111111]">Dashboard</span>
          <div className="flex items-center gap-3">
            <span className="text-sm text-[#5B5342]">{user.full_name}</span>
            <span className={`rounded-full ${badgeColor} px-3 py-1 text-xs capitalize text-[#F4F3EF]`}>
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
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-page-gradient">
          Loading…
        </div>
      }
    >
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  )
}