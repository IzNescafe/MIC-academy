'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, type RegisterInput } from '@/lib/validations/auth'
import { signUp } from '@/lib/auth/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterInput) => {
    setIsLoading(true)
    setFormError(null)
    const result = await signUp(data)
    if (result?.error) {
      const firstError = Object.values(result.error).flat()[0]
      setFormError(firstError || 'Registration failed')
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-auth-gradient">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-[400px] space-y-4 rounded-xl border border-[#D6C6A8] bg-[#FAF6E8]/90 p-8 shadow-xl backdrop-blur-md"
      >
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Create Account</h1>
          <p className="mt-1 text-sm text-[#5B5342]">Join MIC Academy</p>
        </div>

        {formError && <p className="rounded-md bg-red-50 p-2 text-sm text-[#DC2626]">{formError}</p>}

        <div>
          <label className="mb-1 block text-sm text-[#5B5342]">Full Name</label>
          <Input {...register('fullName')} placeholder="Full Name" className="border-[#D6C6A8]" />
          {errors.fullName && <p className="mt-1 text-xs text-[#DC2626]">{errors.fullName.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm text-[#5B5342]">Email</label>
          <Input {...register('email')} type="email" placeholder="Email" className="border-[#D6C6A8]" />
          {errors.email && <p className="mt-1 text-xs text-[#DC2626]">{errors.email.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm text-[#5B5342]">Password</label>
          <Input {...register('password')} type="password" placeholder="Password" className="border-[#D6C6A8]" />
          {errors.password && <p className="mt-1 text-xs text-[#DC2626]">{errors.password.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm text-[#5B5342]">Confirm Password</label>
          <Input {...register('confirmPassword')} type="password" placeholder="Confirm Password" className="border-[#D6C6A8]" />
          {errors.confirmPassword && <p className="mt-1 text-xs text-[#DC2626]">{errors.confirmPassword.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm text-[#5B5342]">Roll Number (optional)</label>
          <Input {...register('rollNumber')} placeholder="2022-MIIT-CSE-021" className="border-[#D6C6A8]" />
        </div>

        <Button type="submit" disabled={isLoading} className="w-full bg-button-gradient text-white">
          {isLoading ? 'Creating account...' : 'Create Account'}
        </Button>

        <p className="text-center text-sm text-[#5B5342]">
          Already have an account?{' '}
          <Link href="/login" className="text-[#355E3B] underline">Sign In</Link>
        </p>
      </form>
    </div>
  )
}