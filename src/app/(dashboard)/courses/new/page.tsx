'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { courseSchema, type CourseInput } from '@/lib/validations/course'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { Club } from '@/types/database'

export default function NewCoursePage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [clubs, setClubs] = useState<Club[]>([])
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
        if (['admin', 'club_leader', 'vice_leader', 'technical_coordinator'].includes(roleName)) {
          setAuthorized(true)
        }
        setChecking(false)
      })
      .catch(() => router.push('/login'))

    fetch('/api/clubs')
      .then((r) => r.json())
      .then((data: Club[]) => setClubs(data))
  }, [router])

  const { register, handleSubmit, formState: { errors } } = useForm<CourseInput>({
    resolver: zodResolver(courseSchema),
    defaultValues: { is_published: false },
  })

  const onSubmit = async (data: CourseInput) => {
    setIsLoading(true)
    setError(null)
    const res = await fetch('/api/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const result = await res.json()
    if (!res.ok) {
      setError(result.error?.message || JSON.stringify(result.error))
      setIsLoading(false)
    } else {
      router.push('/courses')
    }
  }

  if (checking) return <div className="p-6 text-sm text-[#5B5342]">Loading…</div>

  if (!authorized) {
    return (
      <div className="mx-auto max-w-[720px] p-6">
        <div className="rounded-xl border border-[#D6C6A8] bg-card-gradient p-6 text-center">
          <p className="text-sm text-[#DC2626]">You do not have permission to create courses.</p>
          <Button onClick={() => router.push('/courses')} className="mt-4 bg-button-gradient text-white">
            Back to Courses
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[720px]">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#111111]">Create New Course</h1>
        <p className="mt-1 text-sm text-[#5B5342]">Fill in the course information below.</p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 rounded-xl border border-[#D6C6A8] bg-card-gradient p-6 shadow-sm"
      >
        {error && <p className="rounded-md bg-red-50 p-2 text-sm text-[#DC2626]">{error}</p>}

        <div>
          <label className="mb-1 block text-sm font-medium text-[#111111]">
            Course Title <span className="text-[#DC2626]">*</span>
          </label>
          <Input {...register('title')} placeholder="e.g. Web Development Fundamentals" />
          {errors.title && <p className="mt-1 text-xs text-[#DC2626]">{errors.title.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-[#111111]">
            Description <span className="text-[#DC2626]">*</span>
          </label>
          <textarea
            {...register('description')}
            rows={3}
            placeholder="Course overview and learning objectives..."
            className="w-full rounded-md border border-[#D6C6A8] bg-white px-3 py-2 text-sm"
          />
          {errors.description && <p className="mt-1 text-xs text-[#DC2626]">{errors.description.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-[#111111]">
              Instructor <span className="text-[#DC2626]">*</span>
            </label>
            <select
              {...register('instructor_id')}
              className="w-full rounded-md border border-[#D6C6A8] bg-white px-3 py-2 text-sm"
            >
              <option value="">Select instructor...</option>
              {/* TODO: Fetch leaders/vice/tech coordinators for the selected club */}
            </select>
            {errors.instructor_id && <p className="mt-1 text-xs text-[#DC2626]">{errors.instructor_id.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#111111]">Club</label>
            <select
              {...register('club_id')}
              className="w-full rounded-md border border-[#D6C6A8] bg-white px-3 py-2 text-sm"
            >
              <option value="">Select a club</option>
              {clubs.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {errors.club_id && <p className="mt-1 text-xs text-[#DC2626]">{errors.club_id.message}</p>}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-[#111111]">Status</label>
          <select
            {...register('is_published', { setValueAs: (v) => v === 'true' })}
            className="w-full rounded-md border border-[#D6C6A8] bg-white px-3 py-2 text-sm"
            defaultValue="false"
          >
            <option value="false">Draft</option>
            <option value="true">Published</option>
          </select>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push('/courses')}
            className="border-[#5B5342] bg-[#5B5342] text-white hover:bg-[#3E3A32]"
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading} className="bg-button-gradient text-white">
            {isLoading ? 'Saving...' : 'Save Course'}
          </Button>
        </div>
      </form>
    </div>
  )
}