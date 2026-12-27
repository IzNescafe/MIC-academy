'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginInput } from '@/lib/validations/auth'
import { signIn } from '@/lib/auth/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginInput) => {
    setIsLoading(true)
    setFormError(null)
    const result = await signIn(data)
    if (result?.error) {
      const firstError = Object.values(result.error).flat()[0]
      setFormError(firstError || 'Login failed')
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
          <h1 className="text-2xl font-bold text-[#111111]">Sign In</h1>
          <p className="mt-1 text-sm text-[#5B5342]">Welcome back to MIC Academy</p>
        </div>

        {formError && <p className="rounded-md bg-red-50 p-2 text-sm text-[#DC2626]">{formError}</p>}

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

        <Button type="submit" disabled={isLoading} className="w-full bg-button-gradient text-white">
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>

        <p className="text-center text-sm text-[#5B5342]">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-[#355E3B] underline">Register</Link>
        </p>
      </form>
    </div>
  )
}