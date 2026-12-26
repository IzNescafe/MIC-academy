import { requireUser } from '@/lib/auth/get-user'

export default async function SectionPlaceholder({ params }: { params: Promise<{ section: string }> }) {
  const user = await requireUser()
  const { section } = await params
  const title = section.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

  return (
    <div>
      <h1 className="text-2xl font-bold text-[#111111]">{title}</h1>
      <p className="mt-1 text-sm text-[#5B5342]">
        This section is under construction — Week 2–4.
      </p>
      <div className="mt-6 rounded-xl border border-dashed border-[#D6C6A8] bg-card-gradient p-8 text-center">
        <p className="text-sm text-[#5B5342]">
          Coming soon. Signed in as {user.full_name} ({user.roles?.name}).
        </p>
      </div>
    </div>
  )
}