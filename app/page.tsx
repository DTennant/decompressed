'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'

const PLACEHOLDERS = [
  "I'm a photographer in London...",
  "我是一个自由插画师...",
  "I run a small bakery in Brooklyn...",
  "I'm a freelance developer...",
  "Soy diseñadora de interiores en Madrid...",
  "I'm a yoga instructor and wellness coach...",
]

const EXAMPLES = [
  { label: '📸 Photographer', text: "I'm a portrait photographer based in London. I specialize in natural light photography and editorial work. My style is moody and cinematic. I love working with creative people." },
  { label: '🍰 Bakery', text: "I run a small artisan bakery called 'Golden Crust' in Brooklyn. We make sourdough bread, croissants, and custom cakes. Open Tuesday-Sunday 7am-3pm. Instagram: @goldencrust" },
  { label: '💻 Developer', text: "I'm a freelance full-stack developer specializing in React and Node.js. I've worked with startups and agencies for 5 years. I love building beautiful, performant web apps. Based in Berlin." },
  { label: '🎨 Illustrator', text: "我是一个自由插画师，擅长水彩和数字插画。我的作品风格清新自然，常常以植物和动物为主题。曾与多个出版社合作。坐标上海。" },
]

export default function Home() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [placeholderIndex, setPlaceholderIndex] = useState(0)
  const [displayedPlaceholder, setDisplayedPlaceholder] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const router = useRouter()

  // Typewriter effect for placeholder
  useEffect(() => {
    if (input) return // Don't animate if user is typing

    const currentPlaceholder = PLACEHOLDERS[placeholderIndex]
    let charIndex = 0
    let timeout: NodeJS.Timeout

    if (isTyping) {
      // Type out the placeholder
      const typeChar = () => {
        if (charIndex <= currentPlaceholder.length) {
          setDisplayedPlaceholder(currentPlaceholder.slice(0, charIndex))
          charIndex++
          timeout = setTimeout(typeChar, 40 + Math.random() * 30)
        } else {
          // Pause at end, then start erasing
          timeout = setTimeout(() => setIsTyping(false), 2000)
        }
      }
      typeChar()
    } else {
      // Erase the placeholder
      charIndex = currentPlaceholder.length
      const eraseChar = () => {
        if (charIndex >= 0) {
          setDisplayedPlaceholder(currentPlaceholder.slice(0, charIndex))
          charIndex--
          timeout = setTimeout(eraseChar, 20)
        } else {
          setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length)
          setIsTyping(true)
        }
      }
      eraseChar()
    }

    return () => clearTimeout(timeout)
  }, [placeholderIndex, isTyping, input])

  const handleSubmit = useCallback(async () => {
    const description = input.trim()
    if (!description || loading) return

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Generation failed')
      }

      const data = await res.json()
      router.push(`/create?slug=${data.slug}`)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong'
      setError(message)
      setLoading(false)
    }
  }, [input, loading, router])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleExampleClick = (text: string) => {
    setInput(text)
    textareaRef.current?.focus()
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-600/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center gap-8">
        {/* Logo / Title */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Decompressed
            </span>
          </h1>
          <p className="text-zinc-400 text-lg sm:text-xl font-light">
            Describe yourself. Get a website.
          </p>
        </div>

        {/* Input area */}
        <div className="w-full relative group">
          <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 rounded-2xl blur-sm opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
          <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl p-1 transition-all duration-300 group-focus-within:border-zinc-700">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={input ? '' : displayedPlaceholder}
              rows={4}
              className="w-full bg-transparent text-white text-lg px-5 py-4 resize-none focus:outline-none placeholder:text-zinc-600"
              disabled={loading}
            />
            <div className="flex items-center justify-between px-3 pb-3">
              <span className="text-xs text-zinc-600">
                {input.length > 0 ? `${input.length} chars` : 'Press Enter to generate'}
              </span>
              <button
                onClick={handleSubmit}
                disabled={!input.trim() || loading}
                className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-xl hover:from-purple-500 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 text-sm flex items-center gap-2 hover:shadow-lg hover:shadow-purple-500/20"
              >
                {loading ? (
                  <>
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" />
                    </span>
                    Generating...
                  </>
                ) : (
                  'Make it ✨'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="w-full px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Example buttons */}
        <div className="w-full space-y-3">
          <p className="text-xs text-zinc-600 text-center uppercase tracking-wider">Try an example</p>
          <div className="flex flex-wrap justify-center gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.label}
                onClick={() => handleExampleClick(ex.text)}
                disabled={loading}
                className="px-4 py-2 bg-zinc-900/60 border border-zinc-800 rounded-full text-sm text-zinc-400 hover:text-white hover:border-zinc-600 hover:bg-zinc-800/60 transition-all duration-200 disabled:opacity-40"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-zinc-700 text-center mt-8">
          Powered by AI · No sign-up required · Free to try
        </p>
      </div>
    </main>
  )
}
