# Architecture — Decompressed MVP

## Design Principles

1. **One input, one output.** User types a sentence → gets a URL.
2. **Zero technical surface area.** No file trees, no terminals, no config panels.
3. **Generation is invisible.** User sees a progress animation, not streaming code.

## MVP Scope: Personal Portfolio Pages

Why portfolios first:
- No backend needed (static HTML/CSS/JS)
- Everyone can use one (freelancers, students, small businesses)
- Output is instantly shareable and visual
- Natural viral loop ("check out my new site")

## System Components

### 1. Frontend (Next.js App Router)

```
/                → Landing page with hero input box
/create          → Generation flow (input → progress → result)
/s/[slug]        → View generated site (proxy to hosted version)
/dashboard       → User's generated sites (post-MVP)
```

**Landing page UX:**
- Giant input box, center screen
- Placeholder text rotates: "I'm a photographer in London...", "I run a bakery...", "I'm a freelance designer..."
- One button: "Make it"
- No sign-up required for first generation

### 2. Generation Service (API Route)

```
POST /api/generate
Body: { description: string }
Response: { siteUrl: string, previewHtml: string }
```

Flow:
1. Receive natural language description
2. Build system prompt with constraints:
   - Output: single self-contained HTML file
   - Must be responsive (mobile-first)
   - Must include all CSS inline (no external deps)
   - Must be beautiful (modern, clean, professional)
   - Extract: name, profession, contact, any details mentioned
3. Call Claude/GPT-4o to generate complete HTML
4. Validate output (is it valid HTML? does it render?)
5. Deploy to hosting
6. Return URL

### 3. Hosting (Cloudflare Pages/Workers)

Each generated site gets:
- A unique slug: `decompressed.dev/s/jane-photographer`
- Served as static HTML from Cloudflare Pages
- Free tier supports millions of sites

Alternative: store HTML in KV/R2, serve via Worker.

### 4. Iterative Refinement (v1.1)

After seeing the result, user can say:
- "Make the colors warmer"
- "Add my Instagram link"
- "Change the font to something more playful"

This triggers a new generation with the original + modification context.

## Tech Stack

| Component | Choice | Why |
|-----------|--------|-----|
| Frontend | Next.js 14 (App Router) | Fast, SSR, API routes built-in |
| Styling | Tailwind CSS | Rapid UI development |
| LLM | Claude 3.5 Sonnet / GPT-4o | Best at generating complete, styled HTML |
| Hosting (generated sites) | Cloudflare Pages/R2 | Free, fast, global CDN |
| Hosting (app itself) | Vercel | Easy Next.js deployment |
| Database (post-MVP) | SQLite (Turso) or Supabase | Store user<>site mappings |

## Prompt Engineering

The core prompt is the product's secret sauce. Key elements:

```
You are a world-class web designer. Generate a complete, self-contained HTML 
page based on the user's description.

Rules:
- Single HTML file with all CSS/JS inline
- Mobile-first responsive design
- Beautiful, modern, professional aesthetic
- Use Google Fonts (only CDN dependency allowed)
- Include smooth animations and micro-interactions
- Extract all information from the user's description
- Fill in reasonable defaults for anything not specified
- Output ONLY the HTML. No explanation, no markdown.
```

## File Structure

```
decompressed/
├── app/
│   ├── page.tsx              # Landing page
│   ├── create/
│   │   └── page.tsx          # Generation flow
│   ├── s/
│   │   └── [slug]/
│   │       └── page.tsx      # View generated site
│   └── api/
│       └── generate/
│           └── route.ts      # Generation API
├── components/
│   ├── HeroInput.tsx         # Main input box
│   ├── GenerationProgress.tsx # Loading animation
│   └── SitePreview.tsx       # iframe preview
├── lib/
│   ├── llm.ts                # LLM API wrapper
│   ├── deploy.ts             # Site deployment
│   └── prompts.ts            # System prompts
├── public/
├── docs/
│   └── ARCHITECTURE.md       # This file
├── .env.example
├── .gitignore
├── README.md
├── package.json
└── next.config.js
```

## Metrics to Track

- **Time to URL**: seconds from submit to live URL (target: <60s)
- **First-try success rate**: % of generations that produce usable output
- **Share rate**: % of users who share their generated URL
- **Return rate**: % of users who come back to make another site or edit

## Cost Estimate (per generation)

- Claude API: ~$0.01-0.03 per generation (1K input + 4K output tokens)
- Hosting: ~$0 (Cloudflare free tier)
- Total: **~$0.03 per site generated**

At $5/site pricing → ~99% gross margin.
