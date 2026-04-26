# Build a Production App

**When to use:** Starting a new web app from scratch.
**Stack:** React + TypeScript + Tailwind v4 + Vitest + Vercel

---

## Full Prompt

```
Build a production-quality web app with these specs:

App name: [name]
Purpose: [one sentence]
Pages: [list them]
Key features: [list them]

TECH STACK (do not change):
- React + TypeScript + Vite
- Tailwind v4 — index.css uses @import "tailwindcss" (NO @tailwind directives)
- vite.config.ts imports from 'vitest/config' (NOT from 'vite')
- Vitest with environment: 'node'
- react-router-dom for routing — Layout uses children prop (NOT <Outlet />)
- localStorage for persistence (no backend needed)
- vercel.json SPA rewrite: {"rewrites":[{"source":"/(.*)", "destination":"/index.html"}]}

WHAT TO BUILD (in this order):
1. src/types/index.ts — all TypeScript types
2. src/data/ — static data with all required fields
3. src/lib/ — pure functions (no React, no side effects)
4. src/components/Layout.tsx — navbar + footer, children prop
5. src/pages/ — one file per page
6. src/App.tsx — BrowserRouter + Routes, each route wraps page in Layout
7. src/test/ — tests for all lib/ functions and data/ integrity

QUALITY RULES:
- Professional UI: dark theme OR clean light theme, consistent spacing
- Every function in lib/ has at least 3 Vitest tests
- Every data item has all required fields — tested
- No TypeScript errors (run npm run build to verify)
- No unused imports (TS6133 errors = fail)
- Build must pass before calling done

DO NOT:
- Use <Outlet /> (use children prop instead)
- Use @tailwind directives
- Leave old template test files
- Ship without running npm run build
```

---

## Short Version

```
Build [app name]: [purpose].
Stack: React + TypeScript + Tailwind v4 + Vitest.
Pages: [list]. Features: [list].
index.css: @import "tailwindcss". Layout uses children prop.
Write tests for all lib/ functions. Run npm run build — fix until zero errors.
```

---

## Next.js Version

```
Build a production Next.js app:

App name: [name]
Purpose: [one sentence]
Pages/routes: [list them]
Key features: [list them]

STACK:
- Next.js 14 App Router
- TypeScript strict mode
- Tailwind CSS
- Deployed to Vercel

STRUCTURE:
app/
  layout.tsx    — root layout with metadata
  page.tsx      — home page
  [route]/
    page.tsx    — each route as a page
components/     — shared UI components
lib/            — utility functions
types/          — TypeScript types

RULES:
- Server components by default; only add 'use client' when needed
- Every page handles loading.tsx and error.tsx
- No API routes unless absolutely needed
- Mobile-first responsive design
- Run: next build — fix until zero errors
```
