# Pre-Ship Code Review

**When to use:** Before deploying any feature or fix to production.

---

## Full Prompt

```
Review this code before I ship it. Be blunt. Only flag things that actually matter.

DO flag:
- Silent failures (returning fallback data instead of throwing errors)
- Missing cases (switch/if that handles some inputs but not all)
- Unchecked assumptions (code that will crash on null/undefined/empty)
- Security issues (credentials in code, SQL injection, XSS)
- Features that work in happy path but silently fail on error path

DO NOT flag:
- Code style preferences
- Refactoring suggestions unrelated to correctness
- Performance optimizations unless severe
- Things that are already tested

For each real issue found:
1. File and line number
2. What goes wrong
3. What input/condition triggers it
4. One-line fix

Code: [paste here]
```

---

## Short Version

```
Review this before I ship. Flag only: silent failures, missing cases, null crashes,
security issues. Skip style. For each issue: file:line, what breaks, how to trigger,
one-line fix.
```

---

## Pre-Ship Checklist (run yourself before asking for review)

- [ ] `npm run build` passes with zero TypeScript errors
- [ ] Tests pass: `npm test`
- [ ] Every user-facing button/form has an error state (not just happy path)
- [ ] No hardcoded credentials or API keys in code
- [ ] No `console.log` with sensitive data left in
- [ ] Deployed version matches latest commit
- [ ] README reflects the current state of the app
- [ ] `.env.example` is updated with any new variables
