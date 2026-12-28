'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

type Member = {
  id: string
  user_id: string
  is_active: boolean
  profiles: { id: string; full_name: string; email: string } | null
  roles: { name: string } | null
}

type RoleOption = { id: string; name: string }

export function MemberManager({
  clubId,
  initialMembers,
  roleOptions,
  canManage,
}: {
  clubId: string
  initialMembers: Member[]
  roleOptions: RoleOption[]
  canManage: boolean
}) {
  const router = useRouter()
  const [members, setMembers] = useState<Member[]>(initialMembers)
  const [email, setEmail] = useState('')
  const [roleId, setRoleId] = useState(roleOptions[0]?.id ?? '')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const addMember = async () => {
    setLoading(true)
    setError(null)
    const res = await fetch(`/api/clubs/${clubId}/members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, role_id: roleId }),
    })
    const data = await res.json()
    if (!res.ok) {
      setError(data.error || 'Failed to add member')
    } else {
      setEmail('')
      // Update members list directly
      setMembers((prev) => [
        ...prev,
        {
          id: data.id,
          user_id: data.user_id,
          is_active: data.is_active,
          profiles: data.profiles ?? null,
          roles: data.roles ?? null,
        },
      ])
    }
    setLoading(false)
  }

  const removeMember = async (memberId: string) => {
    setLoading(true)
    const res = await fetch(`/api/clubs/${clubId}/members?member_id=${memberId}`, {
      method: 'DELETE',
    })
    if (res.ok) {
      setMembers((prev) => prev.filter((m) => m.id !== memberId))
    }
    setLoading(false)
  }

  const updateRole = async (memberId: string, newRoleId: string) => {
    setLoading(true)
    const res = await fetch(`/api/clubs/${clubId}/members/${memberId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role_id: newRoleId }),
    })
    if (res.ok) {
      const newRole = roleOptions.find((r) => r.id === newRoleId)
      setMembers((prev) =>
        prev.map((m) =>
          m.id === memberId
            ? { ...m, roles: newRole ? { name: newRole.name } : m.roles }
            : m
        )
      )
    }
    setLoading(false)
  }

  return (
    <div className="rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6">
      <h2 className="mb-4 text-[18px] font-bold text-[#111111]">
        Members ({members.length})
      </h2>

      {canManage && (
        <div className="mb-4 flex flex-wrap gap-2">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@mic.test"
            className="h-[40px] flex-1 rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
          />
          <select
            value={roleId}
            onChange={(e) => setRoleId(e.target.value)}
            className="h-[40px] rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
          >
            {roleOptions.map((r) => (
              <option key={r.id} value={r.id}>{r.name.replace(/_/g, ' ')}</option>
            ))}
          </select>
          <button
            onClick={addMember}
            disabled={loading || !email || !roleId}
            className="h-[40px] rounded-md bg-[#355E3B] px-5 text-[14px] text-[#F4F3EF]"
          >
            Add Member
          </button>
        </div>
      )}
      {error && <p className="mb-3 text-sm text-[#DC2626]">{error}</p>}

      {members.length === 0 ? (
        <p className="text-[14px] text-[#5B5342]">No members yet.</p>
      ) : (
        <div className="space-y-2">
          {members.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between rounded-md border border-[#D6C6A8] bg-white px-3 py-2"
            >
              <div>
                <p className="text-[14px] font-medium text-[#111111]">{m.profiles?.full_name}</p>
                <p className="text-[12px] text-[#5B5342]">{m.profiles?.email}</p>
              </div>
              <div className="flex items-center gap-2">
                {canManage ? (
                  <select
                    value={roleOptions.find((r) => r.name === m.roles?.name)?.id ?? ''}
                    onChange={(e) => updateRole(m.id, e.target.value)}
                    className="h-[34px] rounded-md border border-[#D6C6A8] bg-white px-2 text-[13px]"
                  >
                    {roleOptions.map((r) => (
                      <option key={r.id} value={r.id}>{r.name.replace(/_/g, ' ')}</option>
                    ))}
                  </select>
                ) : (
                  <span className="rounded-full bg-[#D4C7A9] px-2 py-0.5 text-[12px] text-[#111111]">
                    {m.roles?.name?.replace(/_/g, ' ')}
                  </span>
                )}
                {canManage && (
                  <button
                    onClick={() => removeMember(m.id)}
                    disabled={loading}
                    className="rounded-md bg-[#DC2626] px-2 py-1 text-[12px] text-white"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}