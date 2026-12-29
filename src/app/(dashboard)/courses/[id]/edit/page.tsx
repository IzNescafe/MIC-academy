'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { courseSchema, type CourseInput } from '@/lib/validations/course'

export default function EditCoursePage() {
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [checking, setChecking] = useState(true)
  const [authorized, setAuthorized] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<CourseInput>({
    resolver: zodResolver(courseSchema),
  })

  useEffect(() => {
    fetch('/api/profile')
      .then((r) => r.json())
      .then(async (profile) => {
        if (!profile || profile.error) {
          router.push('/login')
          return
        }
        const roleName = profile.roles?.name ?? ''
        const isAdmin = roleName === 'admin'
        const isLeader = ['club_leader', 'vice_leader', 'technical_coordinator'].includes(roleName)

        const cRes = await fetch(`/api/courses/${params.id}`)
        if (cRes.ok) {
          const course = await cRes.json()
          const isInstructor = course.instructor_id === profile.id

          if (isAdmin || isLeader || isInstructor) {
            setAuthorized(true)
            reset({
              title: course.title ?? '',
              slug: course.slug ?? '',
              description: course.description ?? '',
              club_id: course.club_id,
              instructor_id: course.instructor_id ?? '',
              thumbnail_url: course.thumbnail_url ?? '',
              is_published: course.is_published ?? false,
            })
          }
        }
        setChecking(false)
      })
      .catch(() => router.push('/login'))
  }, [router, params.id, reset])

  const onSubmit = async (data: CourseInput) => {
    setIsLoading(true)
    setError(null)
    const res = await fetch(`/api/courses/${params.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const result = await res.json()
    if (!res.ok) {
      setError(result.error?.message || JSON.stringify(result.error))
      setIsLoading(false)
    } else {
      router.push(`/courses/${params.id}`)
    }
  }

  if (checking) return <div className="p-6 text-sm text-[#5B5342]">Loading…</div>

  if (!authorized) {
    return (
      <div className="mx-auto max-w-[1080px] p-6">
        <div className="rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6 text-center">
          <p className="text-sm text-[#DC2626]">You do not have permission to edit this course.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1080px]">
      <div className="mb-6">
        <h1 className="text-[24px] font-bold text-[#111111]">Edit Course</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6 shadow-sm">
        {error && <p className="mb-4 rounded-md bg-red-50 p-2 text-sm text-[#DC2626]">{error}</p>}

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">Title</label>
          <input {...register('title')} className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]" />
          {errors.title && <p className="mt-1 text-xs text-[#DC2626]">{errors.title.message}</p>}
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">Slug</label>
          <input {...register('slug')} className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]" />
          {errors.slug && <p className="mt-1 text-xs text-[#DC2626]">{errors.slug.message}</p>}
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">Description</label>
          <textarea {...register('description')} rows={3} className="w-full rounded-md border border-[#D6C6A8] bg-white px-3 py-2 text-[14px]" />
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">Status</label>
          <select
            {...register('is_published', { setValueAs: (v) => v === 'true' })}
            className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
          >
            <option value="true">Published</option>
            <option value="false">Draft</option>
          </select>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.push(`/courses/${params.id}`)}
            className="h-[40px] rounded-md bg-[#5B5342] px-5 text-[14px] text-[#F4F3EF]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="h-[40px] rounded-md bg-[#355E3B] px-5 text-[14px] text-[#F4F3EF]"
          >
            {isLoading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  )
}