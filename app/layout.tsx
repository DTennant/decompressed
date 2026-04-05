import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Decompressed — Software for the rest of us',
  description: 'Say what you need → get a beautiful website. No code, no config, no deploy.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#0a0a0a] text-white">
        {children}
      </body>
    </html>
  )
}
