# Next.js App — Copilot Instructions

## Stack
- Next.js 14 App Router
- TypeScript strict mode
- Tailwind CSS
- Deployed to Vercel

## Structure
```
app/
  layout.tsx      — root layout with metadata
  page.tsx        — home page
  [route]/
    page.tsx      — each route
    loading.tsx   — loading state (optional)
    error.tsx     — error boundary (optional)
components/       — shared UI components
lib/              — utility functions (no React, no side effects)
types/            — TypeScript types
public/           — static assets
```

## Rules
- Server components by default — add `'use client'` only when needed (event handlers, hooks)
- Every page handles loading and error states
- All data fetching in server components or route handlers
- No inline styles — Tailwind classes only
- All dates with `Intl.DateTimeFormat`, all numbers with `Intl.NumberFormat`
- Mobile-first design (320px minimum width)
- Run `next build` before calling done — zero errors required

## Commands
```bash
npm run dev      # development
npm run build    # production build (must pass before shipping)
npm run lint     # ESLint
```

## Environment
- Copy `.env.example` → `.env.local` for local dev
- Never commit `.env.local`
- All secrets via Vercel environment variables in production
