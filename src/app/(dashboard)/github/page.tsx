'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

type GitHubAccount = {
  github_username: string
  github_user_id: string
  connected_at: string
}

type Repo = {
  id: number
  name: string
  full_name: string
  url: string
  private: boolean
  updated_at: string
}

export default function GitHubSettingsPage() {
  const searchParams = useSearchParams()
  const [account, setAccount] = useState<GitHubAccount | null>(null)
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/github/account')
      .then((r) => r.json())
      .then((data) => {
        if (data && data.github_username) {
          setAccount(data)
          return fetch('/api/github/repositories')
        }
        return null
      })
      .then((r) => r?.json())
      .then((data) => {
        if (Array.isArray(data)) setRepos(data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleConnect = () => {
    window.location.href = '/api/github/connect'
  }

  const handleDisconnect = async () => {
    setLoading(true)
    await fetch('/api/github/disconnect', { method: 'DELETE' })
    setAccount(null)
    setRepos([])
    setLoading(false)
  }

  if (loading) return <div className="p-6 text-sm text-[#5B5342]">Loading…</div>

  const connectedParam = searchParams.get('connected')
  const errorParam = searchParams.get('error')

  return (
    <div className="mx-auto max-w-[1080px] p-6">
      <div className="mb-6">
        <Link href="/dashboard" className="text-[14px] text-[#355E3B]">
          ← Back to Dashboard
        </Link>
        <h1 className="mt-2 text-[24px] font-bold text-[#111111]">GitHub Integration</h1>
        <p className="mt-1 text-[14px] text-[#5B5342]">
          Connect your GitHub account to submit assignments via repositories.
        </p>
      </div>

      {connectedParam === 'true' && (
        <p className="mb-4 rounded-md bg-green-50 p-2 text-sm text-[#355E3B]">
          GitHub account connected successfully.
        </p>
      )}
      {errorParam && (
        <p className="mb-4 rounded-md bg-red-50 p-2 text-sm text-[#DC2626]">
          Connection failed: {errorParam}
        </p>
      )}

      <div className="mb-6 rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6">
        {account ? (
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[16px] font-medium text-[#111111]">
                Connected as @{account.github_username}
              </p>
              <p className="mt-1 text-[12px] text-[#5B5342]">
                Connected: {new Date(account.connected_at).toLocaleDateString()}
              </p>
            </div>
            <button
              onClick={handleDisconnect}
              className="h-[40px] rounded-md bg-[#5B5342] px-5 text-[14px] text-[#F4F3EF]"
            >
              Unlink
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <p className="text-[14px] text-[#5B5342]">Not Connected</p>
            <button
              onClick={handleConnect}
              className="h-[40px] rounded-md bg-[#355E3B] px-5 text-[14px] text-[#F4F3EF]"
            >
              Connect GitHub
            </button>
          </div>
        )}
      </div>

      {account && (
        <div className="mb-6 rounded-xl border border-[#D6C6A8] bg-[#FAF6E8] p-6">
          <h2 className="mb-4 text-[18px] font-bold text-[#111111]">
            Your Repositories ({repos.length})
          </h2>
          {repos.length === 0 ? (
            <p className="text-[14px] text-[#5B5342]">No repositories found.</p>
          ) : (
            <div className="space-y-2">
              {repos.slice(0, 10).map((repo) => (
                <a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-md border border-[#D6C6A8] bg-white p-3 hover:shadow-sm"
                >
                  <div>
                    <p className="text-[14px] font-medium text-[#111111]">{repo.full_name}</p>
                    <p className="text-[12px] text-[#5B5342]">
                      {repo.private ? 'Private' : 'Public'} · Updated{' '}
                      {new Date(repo.updated_at).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-[13px] text-[#355E3B] underline">Open →</span>
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="rounded-xl border border-[#D6C6A8] bg-[#FDF7DF] p-4">
        <p className="text-[12px] text-[#5B5342]">
          Your access token is stored server-side in <code>github_tokens</code> (never sent to browser).
        </p>
      </div>
    </div>
  )
}