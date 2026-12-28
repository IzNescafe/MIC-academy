
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function EnrollButton({
  courseId,
  isEnrolled,
}: {
  courseId: string
  isEnrolled: boolean
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleEnroll = async () => {
    setLoading(true)
    setError(null)

    try {
      const res = await fetch(`/api/courses/${courseId}/enroll`, {
        method: isEnrolled ? 'DELETE' : 'POST',
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.error || 'Failed to update enrollment')
        return
      }

      router.refresh()
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        onClick={handleEnroll}
        disabled={loading}
        className={`h-[40px] rounded-md px-5 text-[14px] text-[#F4F3EF] ${
          isEnrolled ? 'bg-[#5B5342]' : 'bg-[#355E3B]'
        }`}
      >
        {loading ? '...' : isEnrolled ? 'Unenroll' : 'Enroll'}
      </button>
      {error && <p className="text-xs text-[#DC2626]">{error}</p>}
    </div>
  )
}
