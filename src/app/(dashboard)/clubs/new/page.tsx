'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { clubSchema, type ClubInput } from '@/lib/validations/club'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function NewClubPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [checking, setChecking] = useState(true)
  const [authorized, setAuthorized] = useState(false)

  useEffect(() => {
    fetch('/api/profile')
      .then((r) => r.json())
      .then((profile) => {
        if (!profile || profile.error) {
          router.push('/login')
          return
        }
        const roleName = profile.roles?.name ?? ''
        if (roleName === 'admin' || roleName === 'club_leader') {
          setAuthorized(true)
        }
        setChecking(false)
      })
      .catch(() => {
        router.push('/login')
      })
  }, [router])

  const { register, handleSubmit, formState: { errors } } = useForm<ClubInput>({
    resolver: zodResolver(clubSchema),
  })

  const onSubmit = async (data: ClubInput) => {
    setIsLoading(true)
    setError(null)
    const res = await fetch('/api/clubs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const result = await res.json()
    if (!res.ok) {
      setError(result.error?.message || JSON.stringify(result.error))
      setIsLoading(false)
    } else {
      router.push('/clubs')
    }
  }

  if (checking) return <div className="p-6 text-sm text-[#5B5342]">Loading…</div>

  if (!authorized) {
    return (
      <div className="mx-auto max-w-lg p-6">
        <div className="rounded-xl border border-[#D6C6A8] bg-card-gradient p-6 text-center">
          <p className="text-sm text-[#DC2626]">You do not have permission to create clubs.</p>
          <Button onClick={() => router.push('/clubs')} className="mt-4 bg-button-gradient text-white">
            Back to Clubs
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="mb-6 text-2xl font-bold text-[#111111]">New Club</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-xl border border-[#D6C6A8] bg-card-gradient p-6">
        {error && <p className="rounded-md bg-red-50 p-2 text-sm text-[#DC2626]">{error}</p>}

        <div>
          <label className="mb-1 block text-sm text-[#5B5342]">Name</label>
          <Input {...register('name')} placeholder="Software Development" />
          {errors.name && <p className="mt-1 text-xs text-[#DC2626]">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm text-[#5B5342]">Slug</label>
          <Input {...register('slug')} placeholder="software-development" />
          {errors.slug && <p className="mt-1 text-xs text-[#DC2626]">{errors.slug.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm text-[#5B5342]">Description</label>
          <Input {...register('description')} placeholder="Club description" />
        </div>

        <Button type="submit" disabled={isLoading} className="w-full bg-button-gradient text-white">
          {isLoading ? 'Creating...' : 'Create Club'}
        </Button>
      </form>
    </div>
  )
}