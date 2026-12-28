'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function PublishButton({
  courseId,
  isPublished,
}: {
  courseId: string
  isPublished: boolean
}) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleToggle = async () => {
    setLoading(true)
    const res = await fetch(`/api/courses/${courseId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_published: !isPublished }),
    })
    if (res.ok) router.refresh()
    setLoading(false)
  }

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`h-[40px] rounded-md px-5 text-[14px] ${
        isPublished ? 'bg-[#D4C7A9] text-[#111111]' : 'bg-[#355E3B] text-[#F4F3EF]'
      }`}
    >
      {loading ? '...' : isPublished ? 'Unpublish' : 'Publish'}
    </button>
  )
}