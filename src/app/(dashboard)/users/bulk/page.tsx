'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

type Role = { id: string; name: string }
type CreatedUser = {
  full_name: string
  email: string
  password: string
  role: string
  roll_number: string | null
}

export default function BulkUsersPage() {
  const router = useRouter()
  const [input, setInput] = useState('')
  const [roleId, setRoleId] = useState('')
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [created, setCreated] = useState<CreatedUser[]>([])
  const [errors, setErrors] = useState<Array<{ full_name: string; error: string }>>([])

  useEffect(() => {
    fetch('/api/admin/users')
      .then((r) => r.json())
      .then((data) => {
        if (data.roles) {
          setRoles(data.roles)
          const studentRole = data.roles.find((r: Role) => r.name === 'student')
          if (studentRole) setRoleId(studentRole.id)
        }
      })
  }, [])

  const handleCreate = async () => {
    setLoading(true)
    setError(null)
    setCreated([])
    setErrors([])

    const lines = input
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0)

    if (lines.length === 0) {
      setError('Enter at least one student name')
      setLoading(false)
      return
    }

    const users = lines.map((name) => ({
      full_name: name,
      role_id: roleId,
    }))

    const res = await fetch('/api/admin/users/bulk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ users }),
    })

    const data = await res.json()
    if (!res.ok) {
      setError(data.error || 'Failed to create users')
      setLoading(false)
      return
    }

    setCreated(data.created ?? [])
    setErrors(data.errors ?? [])
    setInput('')
    setLoading(false)
  }

  const copyAll = () => {
    const text = created
      .map((u) => `${u.full_name} | ${u.email} | ${u.password}`)
      .join('\n')
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="mx-auto max-w-[1080px] p-6">
      <div className="mb-6">
        <h1 className="text-[24px] font-bold text-[#111111]">Bulk Create Users</h1>
        <p className="mt-1 text-[14px] text-[#5B5342]">
          Enter student names (one per line). Emails are auto-generated as name@mic.edu.mm.
        </p>
      </div>

      <div className="rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6 shadow-sm">
        {error && <p className="mb-4 rounded-md bg-red-50 p-2 text-sm text-[#DC2626]">{error}</p>}

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">
            Student Names (one per line)
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={8}
            placeholder={'Shon Lei Zaw\nMin Khant Nyan Tun\nAung Aung'}
            className="w-full rounded-md border border-[#D6C6A8] bg-white px-3 py-2 text-[14px]"
          />
        </div>

        <div className="mb-4">
          <label className="mb-1 block text-[14px] font-medium text-[#111111]">Role</label>
          <select
            value={roleId}
            onChange={(e) => setRoleId(e.target.value)}
            className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
          >
            {roles.map((r) => (
              <option key={r.id} value={r.id}>{r.name.replace(/_/g, ' ')}</option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => router.push('/users')}
            className="h-[40px] rounded-md bg-[#5B5342] px-5 text-[14px] text-[#F4F3EF]"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            disabled={loading || !input.trim() || !roleId}
            className="h-[40px] rounded-md bg-[#355E3B] px-5 text-[14px] text-[#F4F3EF]"
          >
            {loading ? 'Creating...' : 'Create Users'}
          </button>
        </div>
      </div>

      {/* Created Users Output */}
      {created.length > 0 && (
        <div className="mt-6 rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[18px] font-bold text-[#111111]">
              Created Accounts ({created.length})
            </h2>
            <button
              onClick={copyAll}
              className="h-[36px] rounded-md bg-[#D4C7A9] px-4 text-[13px] text-[#111111]"
            >
              Copy All
            </button>
          </div>
          <div className="space-y-2">
            {created.map((u, i) => (
              <div key={i} className="rounded-md border border-[#D6C6A8] bg-white p-3">
                <p className="text-[14px] font-medium text-[#111111]">{u.full_name}</p>
                <p className="text-[13px] text-[#5B5342]">Email: {u.email}</p>
                <p className="text-[13px] text-[#5B5342]">Password: {u.password}</p>
                <p className="text-[12px] text-[#5B5342]">Role: {u.role}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {errors.length > 0 && (
        <div className="mt-6 rounded-xl border border-[#DC2626] bg-red-50 p-4">
          <h2 className="mb-2 text-[14px] font-bold text-[#DC2626]">Errors ({errors.length})</h2>
          {errors.map((e, i) => (
            <p key={i} className="text-[13px] text-[#DC2626]">
              {e.full_name}: {e.error}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}