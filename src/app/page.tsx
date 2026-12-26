import { Suspense } from 'react'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth/get-user'

async function AuthLinks() {
  const user = await getCurrentUser()

  if (user) {
    return (
      <Link href="/dashboard" className="rounded-md bg-button-gradient px-6 py-2.5 text-white shadow-sm">
        Go to Dashboard
      </Link>
    )
  }

  return (
    <>
      <Link href="/login" className="rounded-md bg-button-gradient px-6 py-2.5 text-white shadow-sm">
        Sign In
      </Link>
      <Link href="/register" className="rounded-md border border-[#D6C6A8] bg-[#FAF6E8] px-6 py-2.5 text-[#111111]">
        Register
      </Link>
    </>
  )
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-hero-glow px-6 text-center">
      <h1 className="text-5xl font-bold text-[#111111]">MIC Academy</h1>
      <p className="mt-3 text-lg text-[#5B5342]">Cloud-Based Learning Management System</p>
      <p className="mt-1 text-sm text-[#5B5342]">MIIT Infinity Club — Myanmar Institute of Information Technology</p>

      <div className="mt-8 flex gap-4">
        <Suspense fallback={<div className="h-10 w-32 animate-pulse rounded-md bg-[#EAE2C6]" />}>
          <AuthLinks />
        </Suspense>
      </div>
    </div>
  )
}