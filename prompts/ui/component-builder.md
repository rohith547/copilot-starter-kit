# Build a UI Component

**When to use:** Building a specific UI component — card, form, dashboard, table, etc.

---

## Full Prompt

```
Build this UI component in React + TypeScript + Tailwind v4.

Component: [name]
Purpose: [what it does]
Props: [list them with types]
States: [loading, error, empty, populated — which apply?]

DESIGN RULES:
- Professional grade — should look good in 10 years, not trendy
- Consistent with the rest of the app (dark: bg-stone-900, light: bg-white)
- Every interactive element has hover + focus states
- Mobile-first — works on 320px wide screen
- No hardcoded colors — use Tailwind classes only
- Tailwind v4: @import "tailwindcss" in index.css, NO @tailwind directives

STATES TO HANDLE:
- Loading: show skeleton or spinner, not blank
- Error: show message, not blank/crash
- Empty: show helpful empty state with call-to-action
- Populated: the main content

DO NOT:
- Use inline styles unless absolutely necessary
- Use arbitrary Tailwind values like w-[347px] — use standard scale
- Add animations that distract from content
- Make it depend on external UI libraries (shadcn/radix is OK)

Reference design: [paste screenshot URL or describe the style]
```

---

## Short Version

```
Build [component name] in React + TypeScript + Tailwind v4.
Handle: loading skeleton, error message, empty state, populated state.
Mobile-first. Professional, timeless design. No inline styles.
```

---

## Dashboard Layout Prompt

```
Build a dashboard layout with these sections:

Layout: [sidebar + main content | top nav + main | full-width]
Sections: [list them]
Data displayed: [what each section shows]

RULES:
- Sidebar: fixed width 240px, collapsible on mobile
- Main content: scrollable, max-width 1200px, centered
- Stats cards at top: show [metric], [metric], [metric]
- Charts: use recharts — no other chart library
- All numbers formatted with Intl.NumberFormat
- All dates formatted with Intl.DateTimeFormat
- Responsive: sidebar becomes bottom nav on mobile
```
