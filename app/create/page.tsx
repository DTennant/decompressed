'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useState, useEffect, Suspense } from 'react'

function CreatePageContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const slug = searchParams.get('slug')
  const [copied, setCopied] = useState(false)
  const [iframeLoaded, setIframeLoaded] = useState(false)

  useEffect(() => {
    if (!slug) {
      router.push('/')
    }
  }, [slug, router])

  if (!slug) {
    return null
  }

  const siteUrl = `/s/${slug}`
  const fullUrl = typeof window !== 'undefined'
    ? `${window.location.origin}${siteUrl}`
    : siteUrl

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea')
      textarea.value = fullUrl
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <main className="min-h-screen flex flex-col bg-[#0a0a0a]">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-zinc-800/50 bg-zinc-900/50 backdrop-blur-xl">
        <button
          onClick={() => router.push('/')}
          className="text-sm text-zinc-400 hover:text-white transition-colors flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="flex items-center gap-2">
          <a
            href={siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-sm text-zinc-400 hover:text-white border border-zinc-800 rounded-lg hover:border-zinc-600 transition-all"
          >
            Open ↗
          </a>
          <button
            onClick={handleCopy}
            className="px-4 py-2 text-sm bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-500 hover:to-blue-500 transition-all flex items-center gap-2"
          >
            {copied ? (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
                Copy link
              </>
            )}
          </button>
          <button
            onClick={() => router.push('/')}
            className="px-4 py-2 text-sm text-zinc-400 hover:text-white border border-zinc-800 rounded-lg hover:border-zinc-600 transition-all"
          >
            Try another
          </button>
        </div>
      </div>

      {/* URL display bar */}
      <div className="px-4 sm:px-6 py-2 bg-zinc-900/30 border-b border-zinc-800/30">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="text-green-500">●</span>
          <span className="font-mono truncate">{fullUrl}</span>
        </div>
      </div>

      {/* iframe preview */}
      <div className="flex-1 relative">
        {!iframeLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a]">
            <div className="text-center space-y-4">
              <div className="flex gap-2 justify-center">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" />
              </div>
              <p className="text-zinc-500 text-sm">Loading your site...</p>
            </div>
          </div>
        )}
        <iframe
          src={siteUrl}
          className="w-full h-full border-0"
          style={{ minHeight: 'calc(100vh - 120px)' }}
          onLoad={() => setIframeLoaded(true)}
          title="Generated site preview"
        />
      </div>
    </main>
  )
}

export default function CreatePage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="text-center space-y-4">
          <div className="flex gap-2 justify-center">
            <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
            <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" />
          </div>
          <p className="text-zinc-500 text-sm">Loading...</p>
        </div>
      </main>
    }>
      <CreatePageContent />
    </Suspense>
  )
}
