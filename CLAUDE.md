# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev            # Dev server (Turbopack)
pnpm build          # Production build
pnpm lint           # ESLint
pnpm test           # Vitest (run once)
pnpm test:watch     # Vitest (watch mode)
pnpm test:coverage  # Vitest with coverage

# Run a single test file
pnpm test app/contacte/actions/__tests__/verifyTurnstile.test.ts

# Run tests matching a name pattern
pnpm test -- --reporter=verbose -t "TS3"
```

## Tech Stack

- **Next.js 16** App Router, **React 19**, **TypeScript** (strict)
- **Tailwind CSS v4** (PostCSS-based, `@theme` directive — not `tailwind.config.js`)
- **motion/react** for animations — **not** `framer-motion`
- **Resend** for server-side email (`RESEND_API_KEY`, private)
- **Cloudflare Turnstile** for CAPTCHA (`NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`)
- **react-hot-toast** for notifications
- **Vitest** (node environment) for unit tests
- **pnpm** as package manager
- **React Compiler** enabled in `next.config.ts`

## Architecture

### Route Structure

```
app/
  (home)/          # Home page at /
  (serveis)/       # Service pages: /artterapia, /artperdins, /serveis-externs
  contacte/        # Contact form at /contacte
  qui-som/         # About page
  avis-legal/      # Legal notice
  privacitat/      # Privacy policy
  _components/     # Shared UI components
  _lib/            # Shared data and config (servicesData, siteConfig, quotes)
  _types/          # Shared TypeScript types
  _hooks/          # Shared hooks (useHeader, useFooter, useIsActive)
  _assets/         # Global icons categorized by theme (ARTE, CUERPO, ESPACIO, FLOR)
```

Each feature route owns its own `components/`, `hooks/`, `lib/`, `types/`, and `actions/` subdirectories.

### Import Alias

`@/` maps to the project root (not `src/`):

```typescript
import { siteConfig } from '@/app/_lib/siteConfig';
import type { ContactFormData } from '@/app/contacte/types/form.types';
```

### Client/Server Boundaries

- `"use client"`: Components with interactivity (hooks, motion, toast, Turnstile widget)
- `"use server"`: Server Actions in `app/contacte/actions/` only
- Everything else is server by default

### Configuration (`app/_lib/siteConfig.ts`)

Validates all required env vars at module load time (throws on missing). Exposes a typed `siteConfig` object. `RESEND_API_KEY` and `TURNSTILE_SECRET_KEY` are intentionally **not** in `siteConfig` — they are server-only secrets read lazily at call time.

## Contact Form Security Pipeline

`handleFormSubmit` (Server Action) runs checks in strict order:

1. **Cloudflare Turnstile** (`verifyTurnstile.ts`) — first, before anything that has cost or side effects
2. **IP rate limit** — 10 requests / 5 min per IP (IPv6 normalized to /64)
3. **Validate & sanitize** (`validateAndSanitize`) — name entropy, email regex, disposable domain blocklist, MX DNS check, HTML stripping, enum validation
4. **Email rate limit** — 3 requests / 5 min per email (`+tag` aliases stripped before keying)
5. **Send via Resend** — 2 attempts with 1 s delay; fallback JSON saved to `os.tmpdir()` on failure

The Turnstile token is stripped from `sanitizedData` before any persistence. Rate limit maps are in-memory (reset on cold start) and hard-capped at 5,000 entries.

`validateAndSanitize` is a pure function — it does **not** call Turnstile or access request headers. Tests call it directly without mocking Turnstile.

## Test Structure

All tests live in `app/contacte/actions/__tests__/`. Fixtures are in `_fixtures.ts`. The `baseValidForm` fixture includes `turnstileToken: ''` — tests that exercise `handleFormSubmit` end-to-end mock `verifyTurnstile` separately.

Tests use Vitest globals (`describe`, `it`, `expect`, `vi`) — no imports needed for those.

## Styling Notes

- Custom colors defined in `globals.css` with `@theme`: `shakespeare`, `scampi`, `jacarta`, `violet-blue`, `midnight`, `lilac`
- Custom font "The Seasons" loaded via `@font-face` in `globals.css`
- Mobile-first with standard Tailwind responsive prefixes

## Language

All UI text, form labels, error messages, and content is in **Catalan**. No i18n library — content is hardcoded in data files (`contentData.ts`, `servicesData.ts`).

## Environment Variables

Required in `.env.local` for local development:

```
RESEND_API_KEY=...
NEXT_PUBLIC_SITE_URL=...
NEXT_PUBLIC_OWNER_NAME=...
NEXT_PUBLIC_OWNER_NIF=...
NEXT_PUBLIC_BUSINESS_NAME=...
NEXT_PUBLIC_BUSINESS_ADDRESS=...
NEXT_PUBLIC_CONTACT_EMAIL=...
NEXT_PUBLIC_CONTACT_EMAIL_SCHOOLS=...
NEXT_PUBLIC_CONTACT_PHONE=...
NEXT_PUBLIC_CONTACT_PHONE_WA=...
NEXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA        # always-pass test key for local
TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA       # always-pass test key for local
# CLOUDFLARE_PROXY=true   # only if Cloudflare sits in front of Vercel
# TURNSTILE_SITEVERIFY_ENDPOINT=https://challenges.cloudflare.com/turnstile/v0/siteverify  # override for testing
# TURNSTILE_RETRY_DELAY_MS=500  # delay between Turnstile verification retries (ms)
```

Production uses real Turnstile keys configured in Vercel environment settings.
