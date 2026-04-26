# Diagnose a Bug Fast

**When to use:** Something is broken and you don't know why.

---

## Full Prompt

```
I have a bug. Do not guess. Do not suggest fixes yet. First diagnose.

Bug description: [what the user sees happening]
Expected behavior: [what should happen]

Steps to diagnose:
1. Read every file involved in this user flow end-to-end
2. Trace the exact code path from the user action to the final output
3. Find where the actual behavior diverges from expected behavior
4. State the root cause in one sentence: "The bug is X because Y"
5. Only then suggest the minimal fix

Do NOT:
- Suggest refactoring unrelated code
- Add new features while fixing the bug
- Change more than the minimum lines needed
- Assume the bug is in a different layer than where it actually is

Files involved: [paste relevant files or describe them]
```

---

## Short Version

```
Bug: [describe it]
Trace the code path from user action → handler → DB/API → response.
Find exactly where it diverges. State root cause in one sentence. Fix minimum lines.
```

---

## Silent Bug Checklist

If a feature "does nothing" when you click/submit, check these in order:

1. **Missing switch/if case** — is the input matched by any handler?
2. **Silent return** — does the handler return a fallback instead of throwing?
3. **Wrong variable name** — is the state key used to read different from what was written?
4. **Async not awaited** — is an async function called without `await`?
5. **Old code still running** — is the deployed version actually the fixed version? Check deploy timestamp.
6. **Event listener not attached** — is the button wired to the handler?

---

## Error Handling Audit

```
Audit this code for silent failures. Find every place where:
1. An error is caught but not logged or rethrown
2. An async function is called without await
3. A null/undefined value is used without checking first
4. A function returns undefined when the caller expects a value
5. An array is accessed by index without checking length first

For each issue: file, line, what breaks, fix in one line.

Code: [paste here]
```
