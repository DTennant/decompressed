import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { nanoid } from 'nanoid'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { SYSTEM_PROMPT, buildUserPrompt } from '@/lib/prompts'

const anthropic = new Anthropic()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { description } = body

    if (!description || typeof description !== 'string') {
      return NextResponse.json(
        { error: 'Description is required' },
        { status: 400 }
      )
    }

    if (description.length > 5000) {
      return NextResponse.json(
        { error: 'Description too long (max 5000 characters)' },
        { status: 400 }
      )
    }

    // Generate HTML using Claude
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 16000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: buildUserPrompt(description),
        },
      ],
    })

    // Extract HTML from response
    const textBlock = message.content.find((block) => block.type === 'text')
    if (!textBlock || textBlock.type !== 'text') {
      return NextResponse.json(
        { error: 'Failed to generate HTML' },
        { status: 500 }
      )
    }

    let html = textBlock.text.trim()

    // Clean up any markdown code fences that might have slipped through
    if (html.startsWith('```')) {
      html = html.replace(/^```(?:html)?\n?/, '').replace(/\n?```$/, '')
    }

    // Validate it looks like HTML
    if (!html.includes('<!DOCTYPE html>') && !html.includes('<html')) {
      return NextResponse.json(
        { error: 'Generated output is not valid HTML' },
        { status: 500 }
      )
    }

    // Generate slug and save
    const slug = nanoid(10)
    const generatedDir = join(process.cwd(), '.generated')
    await mkdir(generatedDir, { recursive: true })
    await writeFile(join(generatedDir, `${slug}.html`), html, 'utf-8')

    return NextResponse.json({ slug, html })
  } catch (error: unknown) {
    console.error('Generation error:', error)
    const message = error instanceof Error ? error.message : 'Internal server error'
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}
