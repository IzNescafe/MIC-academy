'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { assignmentSchema, type AssignmentInput } from '@/lib/validations/assignment'
import { createClient } from '@/lib/supabase/client'

export default function NewAssignmentPage() {
  const router = useRouter()
  const params = useParams<{ id: string }>()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [checking, setChecking] = useState(true)
  const [authorized, setAuthorized] = useState(false)
  const [files, setFiles] = useState<File[]>([])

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
        const isClubLeader = ['club_leader', 'vice_leader', 'technical_coordinator'].includes(roleName)

        let isInstructor = false
        if (params.id) {
          const courseRes = await fetch(`/api/courses/${params.id}`)
          if (courseRes.ok) {
            const course = await courseRes.json()
            isInstructor = course.instructor_id === profile.id
          }
        }

        if (isInstructor || isAdmin || isClubLeader) setAuthorized(true)
        setChecking(false)
      })
      .catch(() => router.push('/login'))
  }, [router, params.id])

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<AssignmentInput>({
    resolver: zodResolver(assignmentSchema),
    defaultValues: {
      requires_github: false,
      course_id: params.id,
      max_files: 1,
    },
  })

  const maxFiles = Number(watch('max_files') ?? 1)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? [])
    if (selected.length === 0) return

    const merged = [...files]
    for (const f of selected) {
      const exists = merged.some((x) => x.name === f.name && x.size === f.size)
      if (!exists) merged.push(f)
    }

    if (merged.length > maxFiles) {
      setError(`You can upload up to ${maxFiles} file(s) only.`)
      setFiles(merged.slice(0, maxFiles))
    } else {
      setError(null)
      setFiles(merged)
    }

    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
    setError(null)
  }

  const onSubmit = async (data: AssignmentInput) => {
    setIsLoading(true)
    setError(null)

    if (files.length > maxFiles) {
      setError(`You can upload up to ${maxFiles} file(s) only.`)
      setIsLoading(false)
      return
    }

    const supabase = createClient()
    const uploadedUrls: string[] = []

    for (const f of files) {
      const ext = f.name.split('.').pop()
      const fileName = `assignment-${crypto.randomUUID()}.${ext}`
      const { error: uploadError } = await supabase.storage
        .from('assignment-submissions')
        .upload(fileName, f)

      if (uploadError) {
        setError(`Upload failed: ${uploadError.message}`)
        setIsLoading(false)
        return
      }
      const { data: publicUrl } = supabase.storage.from('assignment-submissions').getPublicUrl(fileName)
      uploadedUrls.push(publicUrl.publicUrl)
    }

    const res = await fetch('/api/assignments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...data,
        course_id: params.id,
        file_url: uploadedUrls[0] ?? null,
        file_urls: uploadedUrls,
        max_files: maxFiles,
      }),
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
          <p className="text-sm text-[#DC2626]">You do not have permission to add assignments.</p>
          <button
            onClick={() => router.push(`/courses/${params.id}`)}
            className="mt-4 rounded-md bg-[#355E3B] px-4 py-2 text-sm text-[#F4F3EF]"
          >
            Back to Course
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1080px]">
      <div className="mb-6">
        <h1 className="text-[24px] font-bold text-[#111111]">Create New Assignment</h1>
        <p className="mt-1 text-[14px] text-[#5B5342]">Fill in the assignment details below.</p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6 shadow-sm"
      >
        {error && <p className="mb-4 rounded-md bg-red-50 p-2 text-sm text-[#DC2626]">{error}</p>}

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">
            Assignment Title <span className="text-[#DC2626]">*</span>
          </label>
          <input
            {...register('title')}
            placeholder="e.g. Assignment 1 — Build a Landing Page"
            className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
          />
          {errors.title && <p className="mt-1 text-xs text-[#DC2626]">{errors.title.message}</p>}
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">
            Description <span className="text-[#DC2626]">*</span>
          </label>
          <textarea
            {...register('description')}
            rows={2}
            placeholder="Brief overview of the assignment..."
            className="w-full rounded-md border border-[#D6C6A8] bg-white px-3 py-2 text-[14px]"
          />
          {errors.description && <p className="mt-1 text-xs text-[#DC2626]">{errors.description.message}</p>}
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">
            Instructions <span className="text-[#DC2626]">*</span>
          </label>
          <textarea
            {...register('instructions')}
            rows={4}
            placeholder="Detailed submission instructions, grading criteria..."
            className="w-full rounded-md border border-[#D6C6A8] bg-white px-3 py-2 text-[14px]"
          />
          {errors.instructions && <p className="mt-1 text-xs text-[#DC2626]">{errors.instructions.message}</p>}
        </div>

        <div className="mb-4 grid grid-cols-3 gap-6">
          <div>
            <label className="mb-1 block text-[14px] font-medium text-[#111111]">
              Due Date <span className="text-[#DC2626]">*</span>
            </label>
            <input
              {...register('due_date')}
              type="datetime-local"
              className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
            />
            {errors.due_date && <p className="mt-1 text-xs text-[#DC2626]">{errors.due_date.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-[14px] font-medium text-[#111111]">
              Max Score <span className="text-[#DC2626]">*</span>
            </label>
            <input
              {...register('max_score')}
              type="number"
              min={0}
              placeholder="100"
              className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
            />
            {errors.max_score && <p className="mt-1 text-xs text-[#DC2626]">{errors.max_score.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-[14px] font-medium text-[#111111]">
              File Limit (1–5) <span className="text-[#DC2626]">*</span>
            </label>
            <select
              {...register('max_files')}
              className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n} file{n > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">
            Upload File (PDF or ZIP) (Optional)
          </label>
          <div className="flex min-h-[88px] flex-col items-center justify-center rounded-md border border-dashed border-[#D6C6A8] bg-white px-3 py-3 text-center">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="application/pdf,application/zip"
              onChange={handleFileChange}
              className="w-full text-xs text-[#5B5342]"
            />
            <p className="mt-1 text-[12px] text-[#5B5342]">
              Click to add PDF or ZIP files (Max {maxFiles} file(s))
            </p>
          </div>
        </div>

        {files.length > 0 && (
          <div className="mb-4 space-y-2">
            <p className="text-[13px] font-medium text-[#5B5342]">
              Selected Files ({files.length}/{maxFiles})
            </p>
            {files.map((f, i) => (
              <div
                key={`${f.name}-${i}`}
                className="flex items-center justify-between rounded-md border border-[#D6C6A8] bg-white px-3 py-2"
              >
                <span className="truncate text-[13px] text-[#111111]">{f.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  className="ml-3 rounded-md bg-[#DC2626] px-2 py-0.5 text-xs text-white"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mb-4 flex items-center gap-2">
          <input
            type="checkbox"
            id="requires_github"
            {...register('requires_github')}
            className="h-4 w-4 rounded border-[#D6C6A8]"
          />
          <label htmlFor="requires_github" className="text-[14px] text-[#5B5342]">
            Requires GitHub Repository Submission
          </label>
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
            {isLoading ? 'Saving...' : 'Save Assignment'}
          </button>
        </div>
      </form>
    </div>
  )
}