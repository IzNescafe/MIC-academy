'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function EnrollButton({ courseId, isEnrolled }: { courseId: string; isEnrolled: boolean }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleEnroll = async () => {
    setLoading(true)
    const res = await fetch(`/api/courses/${courseId}/enroll`, {
      method: isEnrolled ? 'DELETE' : 'POST',
    })
    if (res.ok) {
      router.refresh()
    }
    setLoading(false)
  }

  return (
    <button
      onClick={handleEnroll}
      disabled={loading}
      className={`h-[40px] rounded-md px-5 text-[14px] text-[#F4F3EF] ${
        isEnrolled ? 'bg-[#5B5342]' : 'bg-[#355E3B]'
      }`}
    >
      {loading ? '...' : isEnrolled ? 'Unenroll' : 'Enroll'}
    </button>
  )
}