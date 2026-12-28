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

    fetch('/api/clubs').then((r) => r.json()).then((data: Club[]) => setClubs(data))
  }, [router])

  const { register, handleSubmit, formState: { errors } } = useForm<CourseInput>({
    resolver: zodResolver(courseSchema),
    defaultValues: { is_published: true },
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
      <div className="mx-auto max-w-[1080px] p-6">
        <div className="rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6 text-center">
          <p className="text-sm text-[#DC2626]">You do not have permission to create courses.</p>
          <Button onClick={() => router.push('/courses')} className="mt-4 bg-[#355E3B] text-white">
            Back to Courses
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1080px]">
      <div className="mb-6">
        <h1 className="text-[24px] font-bold text-[#111111]">Create New Course</h1>
        <p className="mt-1 text-[14px] text-[#5B5342]">Fill in the course information below.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6 shadow-sm">
        {error && <p className="mb-4 rounded-md bg-red-50 p-2 text-sm text-[#DC2626]">{error}</p>}

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">
            Course Title <span className="text-[#DC2626]">*</span>
          </label>
          <Input {...register('title')} placeholder="e.g. Web Development Fundamentals" />
          {errors.title && <p className="mt-1 text-xs text-[#DC2626]">{errors.title.message}</p>}
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">
            Description <span className="text-[#DC2626]">*</span>
          </label>
          <textarea
            {...register('description')}
            rows={3}
            placeholder="Course overview and learning objectives..."
            className="w-full rounded-md border border-[#D6C6A8] bg-white px-3 py-2 text-[14px]"
          />
        </div>

        <div className="mb-4 grid grid-cols-2 gap-6">
          <div>
            <label className="mb-1 block text-[14px] font-medium text-[#111111]">
              Club <span className="text-[#DC2626]">*</span>
            </label>
            <select
              {...register('club_id')}
              className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
            >
              <option value="">Select a club</option>
              {clubs.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {errors.club_id && <p className="mt-1 text-xs text-[#DC2626]">{errors.club_id.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-[14px] font-medium text-[#111111]">Status</label>
            <select
              {...register('is_published', { setValueAs: (v) => v === 'true' })}
              defaultValue="true"
              className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
            >
              <option value="true">Published</option>
              <option value="false">Draft</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.push('/courses')}
            className="h-[40px] rounded-md bg-[#5B5342] px-5 text-[14px] text-[#F4F3EF]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="h-[40px] rounded-md bg-[#355E3B] px-5 text-[14px] text-[#F4F3EF]"
          >
            {isLoading ? 'Creating...' : 'Create Course'}
          </button>
        </div>
      </form>
    </div>
  )
}