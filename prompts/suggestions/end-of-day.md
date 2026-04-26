# End-of-Day Suggestions

**When to use:** At the end of every coding session to capture lessons.
**Output goes to:** `prompts/suggestions/YYYY-MM-DD.md`

---

## Full Prompt

```
You are my honest technical coach. Review today's coding session and write an
end-of-day suggestions entry. Be blunt — no diplomacy, no flattery.

Today's session summary: [describe what you built/fixed]
Bugs that came up: [list them]
Things that took longer than expected: [list them]

Write the entry in this format:

1. WHAT WENT WELL — what should I keep doing?

2. WHAT BROKE AND WHY — for each bug:
   - Real root cause (not the surface symptom)
   - Why it wasn't caught earlier
   - How long it survived before being found
   - How fast it was fixed once diagnosed

3. PATTERNS TO WATCH — recurring mistakes I keep making
   Format as a table: Pattern | What to do instead

4. ONE HABIT TO BUILD — single most important thing to add to my workflow
   Must be concrete and actionable, not vague advice

5. SUGGESTIONS FOR NEXT SESSION — top 3-5 specific things to do tomorrow

Be honest. If I wasted time on something avoidable, say it clearly.
The goal is to get better, not to feel good.
```

---

## Short Version

```
Review today: I built [X], bugs found were [Y], things that were slow were [Z].
Write end-of-day entry: what went well, root causes of bugs, patterns to stop,
one habit to build, top 3 things for tomorrow. Be blunt.
```

---

## When to Run This

Run at the end of every session where you:
- Fixed a bug that was in production
- Had something take 2x longer than expected
- Did something you've done wrong before
- Learned something you'll want to remember

---

## Template for the output file

Save output as `prompts/suggestions/YYYY-MM-DD.md`:

```markdown
## YYYY-MM-DD

### What I built/fixed
[one paragraph]

### What went well
- [bullet points]

### What broke and why
| Bug | Root Cause | How long? | Fixed in |
|-----|-----------|-----------|---------|
| ... | ... | ... | ... |

### Patterns to watch
| Pattern | What to do instead |
|---------|-------------------|
| ... | ... |

### One habit to build
[one concrete, actionable habit]

### Tomorrow's top 3
1. [most important]
2. [second]
3. [third]
```
