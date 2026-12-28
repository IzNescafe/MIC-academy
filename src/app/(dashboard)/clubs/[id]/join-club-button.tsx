'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function JoinClubButton({ clubId }: { clubId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleJoin = async () => {
    setLoading(true)
    // ဤနေရာတွင် Club Member အဖြစ် ထည့်သွင်းရန် API ကို ခေါ်ပါ
    const res = await fetch(`/api/clubs/${clubId}/join`, {
      method: 'POST',
    })
    if (res.ok) {
      router.refresh()
    }
    setLoading(false)
  }

  return (
    <button
      onClick={handleJoin}
      disabled={loading}
      className="h-[40px] rounded-md bg-[#355E3B] px-5 text-[14px] text-[#F4F3EF]"
    >
      {loading ? 'Joining...' : 'Join Club'}
    </button>
  )
}