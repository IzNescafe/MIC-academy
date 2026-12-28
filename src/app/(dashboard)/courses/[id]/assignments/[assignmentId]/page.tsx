'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type ProfileData = {
  id: string
  full_name: string
  email: string
  roles: { name: string } | null
}

type AssignmentData = {
  id: string
  title: string
  description: string | null
  instructions: string | null
  due_date: string | null
  max_score: number | null
  requires_github: boolean
  file_urls: string[] | null
}

type SubmissionData = {
  id: string
  student_id: string
  repo_url: string | null
  file_url: string | null
  file_urls: string[] | null
  status: string
  score: number | null
  submitted_at: string
  profiles: { full_name: string; email: string } | null
}

export default function AssignmentDetailPage() {
  const router = useRouter()
  const params = useParams<{ id: string; assignmentId: string }>()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [assignment, setAssignment] = useState<AssignmentData | null>(null)
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [submissions, setSubmissions] = useState<SubmissionData[]>([])
  const [repoUrl, setRepoUrl] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    fetch('/api/profile')
      .then((r) => r.json())
      .then(async (p: ProfileData) => {
        if (!p || !p.id) {
          router.push('/login')
          return
        }
        setProfile(p)

        const aRes = await fetch(`/api/assignments/${params.assignmentId}`)
        if (aRes.ok) {
          const a: AssignmentData = await aRes.json()
          setAssignment(a)
        }

        const sRes = await fetch(`/api/submissions?assignment_id=${params.assignmentId}`)
        if (sRes.ok) {
          const s: SubmissionData[] = await sRes.json()
          setSubmissions(s)
        }

        setChecking(false)
      })
      .catch(() => router.push('/login'))
  }, [router, params.assignmentId])

  const canGrade = ['admin', 'club_leader', 'vice_leader', 'technical_coordinator'].includes(
    profile?.roles?.name ?? ''
  )

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? [])
    if (selected.length > 0) {
      setFiles((prev) => [...prev, ...selected])
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const removeFile = (i: number) => setFiles((prev) => prev.filter((_, idx) => idx !== i))

  const onSubmitSubmission = async () => {
    setIsLoading(true)
    setError(null)
    const supabase = createClient()
    const uploadedUrls: string[] = []

    for (const f of files) {
      const ext = f.name.split('.').pop()
      const fileName = `submission-${crypto.randomUUID()}.${ext}`
      const { error: upErr } = await supabase.storage
        .from('assignment-submissions')
        .upload(fileName, f)
      if (upErr) {
        setError(`Upload failed: ${upErr.message}`)
        setIsLoading(false)
        return
      }
      const { data: pub } = supabase.storage.from('assignment-submissions').getPublicUrl(fileName)
      uploadedUrls.push(pub.publicUrl)
    }

    const res = await fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        assignment_id: params.assignmentId,
        repo_url: repoUrl,
        file_url: uploadedUrls[0] ?? null,
        file_urls: uploadedUrls,
      }),
    })
    const result = await res.json()
    if (!res.ok) {
      setError(result.error?.message || JSON.stringify(result.error))
      setIsLoading(false)
      return
    }
    const sRes = await fetch(`/api/submissions?assignment_id=${params.assignmentId}`)
    if (sRes.ok) setSubmissions(await sRes.json())
    setFiles([])
    setRepoUrl('')
    setIsLoading(false)
  }

  const handleGrade = async (submissionId: string, score: number) => {
    await fetch(`/api/submissions/${submissionId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ score }),
    })
    const sRes = await fetch(`/api/submissions?assignment_id=${params.assignmentId}`)
    if (sRes.ok) setSubmissions(await sRes.json())
  }

  if (checking) return <div className="p-6 text-sm text-[#5B5342]">Loading…</div>

  if (!assignment) {
    return (
      <div className="mx-auto max-w-[1080px] p-6">
        <p className="text-sm text-[#DC2626]">Assignment not found.</p>
      </div>
    )
  }

  const mySubmission = submissions.find((s) => s.student_id === profile?.id)
  const isStudent = profile?.roles?.name === 'student'

  return (
    <div className="mx-auto max-w-[1080px] p-6">
      <div className="mb-6">
        <button
          onClick={() => router.push(`/courses/${params.id}`)}
          className="text-[14px] text-[#355E3B]"
        >
          ← Back to Course
        </button>
        <h1 className="mt-2 text-[24px] font-bold text-[#111111]">{assignment.title}</h1>
        <p className="mt-1 text-[14px] text-[#5B5342]">{assignment.description}</p>
        <p className="mt-1 text-[12px] text-[#5B5342]">
          Due: {assignment.due_date ? new Date(assignment.due_date).toLocaleString() : '—'} · Max Score: {assignment.max_score ?? '—'}
        </p>
      </div>

      {/* Assignment Files — dynamic flex-wrap, spacing ပါ */}
      {assignment.file_urls && assignment.file_urls.length > 0 && (
        <div className="mb-6 rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-4">
          <h3 className="mb-2 text-[14px] font-medium text-[#111111]">
            Assignment Files ({assignment.file_urls.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {assignment.file_urls.map((url, i) => (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-[#D6C6A8] bg-[#FDF7DF] px-3 py-1.5 text-[12px] text-[#355E3B] underline"
              >
                File {i + 1}
              </a>
            ))}
          </div>
        </div>
      )}

      {isStudent && (
        <div className="mb-6 w-full rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6">
          <h2 className="mb-4 text-[18px] font-bold text-[#111111]">Submit Assignment</h2>
          {mySubmission ? (
            <div className="rounded-md border border-[#D6C6A8] bg-white p-4">
              <p className="text-[14px] text-[#111111]">
                Status: <span className="capitalize">{mySubmission.status}</span>
              </p>
              {mySubmission.score !== null && (
                <p className="mt-1 text-[14px] text-[#5B5342]">Score: {mySubmission.score}</p>
              )}
              {mySubmission.repo_url && (
                <a href={mySubmission.repo_url} target="_blank" rel="noopener noreferrer"
                  className="mt-2 block text-[13px] text-[#355E3B] underline">
                  Repository
                </a>
              )}
              {mySubmission.file_urls && mySubmission.file_urls.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {mySubmission.file_urls.map((url, i) => (
                    <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                      className="text-[13px] text-[#355E3B] underline">
                      Submitted File {i + 1}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {error && <p className="rounded-md bg-red-50 p-2 text-sm text-[#DC2626]">{error}</p>}
              {assignment.requires_github && (
                <div>
                  <label className="mb-1 block text-[14px] font-medium text-[#111111]">
                    GitHub Repository URL
                  </label>
                  <input
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/username/repo"
                    className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
                  />
                </div>
              )}
              <div>
                <label className="mb-1 block text-[14px] font-medium text-[#111111]">
                  Upload Submission Files
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="application/pdf,application/zip"
                  onChange={handleFileChange}
                  className="w-full text-xs text-[#5B5342]"
                />
                {files.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {files.map((f, i) => (
                      <li key={i} className="flex justify-between text-[13px]">
                        <span>{f.name}</span>
                        <button type="button" onClick={() => removeFile(i)} className="text-red-600">
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <button
                onClick={onSubmitSubmission}
                disabled={isLoading}
                className="h-[40px] rounded-md bg-[#355E3B] px-5 text-[14px] text-[#F4F3EF]"
              >
                {isLoading ? 'Submitting...' : 'Submit Assignment'}
              </button>
            </div>
          )}
        </div>
      )}

      {canGrade && (
        <div className="w-full rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6">
          <h2 className="mb-4 text-[18px] font-bold text-[#111111]">
            Submissions ({submissions.length})
          </h2>
          {submissions.length === 0 ? (
            <p className="text-[14px] text-[#5B5342]">No submissions yet.</p>
          ) : (
            <div className="space-y-3">
              {submissions.map((sub) => (
                <div key={sub.id} className="rounded-md border border-[#D6C6A8] bg-white p-4">
                  <div className="flex justify-between">
                    <p className="text-[14px] font-medium text-[#111111]">
                      {sub.profiles?.full_name ?? sub.student_id}
                    </p>
                    <span className="rounded-full bg-[#D4C7A9] px-2 py-0.5 text-[12px] capitalize">
                      {sub.status}
                    </span>
                  </div>
                  {sub.repo_url && (
                    <a href={sub.repo_url} target="_blank" rel="noopener noreferrer"
                      className="mt-1 block text-[13px] text-[#355E3B] underline">
                      Repository
                    </a>
                  )}
                  {sub.file_urls && sub.file_urls.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {sub.file_urls.map((url, i) => (
                        <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                          className="text-[13px] text-[#355E3B] underline">
                          File {i + 1}
                        </a>
                      ))}
                    </div>
                  )}
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Score"
                      defaultValue={sub.score ?? ''}
                      onBlur={(e) => {
                        const score = Number(e.target.value)
                        if (!Number.isNaN(score) && score >= 0) handleGrade(sub.id, score)
                      }}
                      className="h-[36px] w-[100px] rounded-md border border-[#D6C6A8] bg-white px-2 text-[13px]"
                    />
                    <span className="text-[12px] text-[#5B5342]">/ {assignment.max_score ?? '—'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}