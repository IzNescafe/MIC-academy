'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

type Role = { id: string; name: string }

export default function NewUserPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [rollNumber, setRollNumber] = useState('')
  const [password, setPassword] = useState('')
  const [roleId, setRoleId] = useState('')
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/admin/users')
      .then((r) => r.json())
      .then((data: { roles?: Role[] }) => {
        if (data.roles) {
          setRoles(data.roles)
          const studentRole = data.roles.find((r) => r.name === 'student')
          if (studentRole) setRoleId(studentRole.id)
        }
      })
      .catch((err) => console.error('[users/new] fetch error:', err))
  }, [])

  const generatePassword = () => {
    const pwd = crypto.randomUUID().slice(0, 12)
    setPassword(pwd)
  }

  const handleCreate = async () => {
    setLoading(true)
    setError(null)
    setSuccess(null)

    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        full_name: fullName,
        roll_number: rollNumber,
        password,
        role_id: roleId,
      }),
    })

    const data = await res.json()
    if (!res.ok) {
      setError(data.error || 'Failed to create user')
      setLoading(false)
      return
    }

    setSuccess(`User created: ${email} / Password: ${password}`)
    setEmail('')
    setFullName('')
    setRollNumber('')
    setPassword('')
    setLoading(false)
  }

  return (
    <div className="mx-auto max-w-[720px] p-6">
      <div className="mb-6">
        <h1 className="text-[24px] font-bold text-[#111111]">Create User Account</h1>
        <p className="mt-1 text-[14px] text-[#5B5342]">
          Create accounts for students and club members (e.g., student1@mic.edu.mm)
        </p>
      </div>

      <div className="rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6 shadow-sm">
        {error && (
          <p className="mb-4 rounded-md bg-red-50 p-2 text-sm text-[#DC2626]">{error}</p>
        )}
        {success && (
          <p className="mb-4 rounded-md bg-green-50 p-2 text-sm text-[#355E3B]">{success}</p>
        )}

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-[14px] font-medium text-[#111111]">
              Email <span className="text-[#DC2626]">*</span>
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student1@mic.edu.mm"
              className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
            />
          </div>

          <div>
            <label className="mb-1 block text-[14px] font-medium text-[#111111]">
              Full Name <span className="text-[#DC2626]">*</span>
            </label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Student One"
              className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
            />
          </div>

          <div>
            <label className="mb-1 block text-[14px] font-medium text-[#111111]">
              Roll Number
            </label>
            <input
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="2022-MIIT-CSE-021"
              className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
            />
          </div>

          <div>
            <label className="mb-1 block text-[14px] font-medium text-[#111111]">
              Role <span className="text-[#DC2626]">*</span>
            </label>
            <select
              value={roleId}
              onChange={(e) => setRoleId(e.target.value)}
              className="h-[40px] w-full rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
            >
              <option value="">Select role</option>
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[14px] font-medium text-[#111111]">
              Password <span className="text-[#DC2626]">*</span>
            </label>
            <div className="flex gap-2">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="h-[40px] flex-1 rounded-md border border-[#D6C6A8] bg-white px-3 text-[14px]"
              />
              <button
                type="button"
                onClick={generatePassword}
                className="h-[40px] rounded-md bg-[#D4C7A9] px-4 text-[13px] text-[#111111]"
              >
                Generate
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => router.push('/users')}
              className="h-[40px] rounded-md bg-[#5B5342] px-5 text-[14px] text-[#F4F3EF]"
            >
              Cancel
            </button>
            <button
              onClick={handleCreate}
              disabled={loading || !email || !fullName || !password || !roleId}
              className="h-[40px] rounded-md bg-[#355E3B] px-5 text-[14px] text-[#F4F3EF]"
            >
              {loading ? 'Creating...' : 'Create User'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}