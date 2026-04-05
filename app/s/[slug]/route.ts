import { NextRequest, NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import { join } from 'path'

export async function GET(
  _request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params

    // Sanitize slug to prevent directory traversal
    if (!/^[a-zA-Z0-9_-]+$/.test(slug)) {
      return new NextResponse('Not found', { status: 404 })
    }

    const filePath = join(process.cwd(), '.generated', `${slug}.html`)
    const html = await readFile(filePath, 'utf-8')

    return new NextResponse(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch {
    return new NextResponse('Not found', { status: 404 })
  }
}
