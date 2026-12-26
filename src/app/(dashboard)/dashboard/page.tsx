import { requireUser } from '@/lib/auth/get-user'
import { createClient } from '@/lib/supabase/server'

export default async function DashboardPage() {
  const user = await requireUser()
  const supabase = await createClient()

  const roleName = user.roles?.name || 'student'

  const { count: clubCount } = await supabase.from('clubs').select('*', { count: 'exact', head: true })
  const { count: courseCount } = await supabase.from('courses').select('*', { count: 'exact', head: true })

  const stats = roleName === 'admin'
    ? [
        { label: 'Total Users', value: '—' },
        { label: 'Total Clubs', value: clubCount ?? 0 },
        { label: 'Total Courses', value: courseCount ?? 0 },
        { label: 'Active Enrollments', value: '—' },
      ]
    : [
        { label: 'Enrolled Courses', value: '—' },
        { label: 'Pending Assignments', value: '—' },
        { label: 'Completed Lectures', value: '—' },
        { label: 'GitHub Linked', value: '—' },
      ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#111111]">Welcome back, {user.full_name}</h1>
      <p className="mt-1 text-sm text-[#5B5342]">Role: {roleName.replace(/_/g, ' ')}</p>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-[#D6C6A8] bg-card-gradient p-4 shadow-sm">
            <p className="text-xs text-[#5B5342]">{s.label}</p>
            <p className="mt-2 text-2xl font-bold text-[#111111]">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}