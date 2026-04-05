# Decompressed

**Software for the rest of us.**

Say what you need → get a tool that works. No code, no config, no deploy.

## What is this?

99.4% of humans have never written a line of code. Yet everyone has problems that software could solve. Decompressed bridges that gap.

LLMs have compressed the world's software into their weights. Your words are the decompression key. We provide the runtime.

**Prompt → Working tool → Shareable URL. Under 60 seconds.**

## Vision

| Layer | Traditional | Vibe Coding (Bolt/Lovable) | **Decompressed** |
|-------|------------|---------------------------|-----------------|
| Target user | Developers (0.6%) | Tech-adjacent (5%) | **Everyone (99%)** |
| Input | Code | Prompts + code tweaks | **Natural language only** |
| Output | Source code | Project (files, configs) | **Running tool (URL)** |
| Deploys? | You figure it out | Semi-automatic | **Invisible** |
| Maintains? | You | You | **Automatic** |

## Status

🚧 **Early prototype** — starting with personal portfolio pages as the first vertical.

## Architecture (MVP)

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Chat UI   │────▶│  Generation  │────▶│   Hosting    │
│  (Next.js)  │     │   Service    │     │  (Workers/   │
│             │◀────│  (LLM API)   │     │   Pages)     │
└─────────────┘     └──────────────┘     └─────────────┘
      │                                        │
      └──── User sees: input box + result URL ─┘
```

## Getting Started

```bash
# Install dependencies
pnpm install

# Set up environment
cp .env.example .env.local
# Add your API keys

# Run dev server
pnpm dev
```

## Roadmap

- [x] Repo setup
- [ ] Landing page with single input box
- [ ] LLM-powered site generation (portfolio pages)
- [ ] Auto-deploy to unique URL
- [ ] Iterative refinement via chat
- [ ] Expand to more verticals (forms, dashboards, tools)

## Philosophy

1. **No code visible. Ever.** Users see their tool, not source files.
2. **No technical vocabulary.** Not "deploy" — "上线". Not "database" — "记住数据".
3. **< 2 minutes from idea to URL.** Anything longer and you've lost them.
4. **Mobile-first.** The 99% lives on phones.
5. **Software as decompression.** LLM = compressed library. Prompt = key. Harness = runtime.

## License

MIT
