# Telegram Bot — Production Template

Use this prompt when building any Telegram bot. Paste it at the top, then describe your domain below it.

---

## Full Prompt

```
Build a production-ready Telegram bot in Node.js with these features:

## Core UX
- Register all commands via bot.setMyCommands() on startup so they appear in the "/" menu
- /help command grouped by category with Markdown formatting
- All commands show inline keyboard buttons — never ask users to type freeform when a button works
- Fuzzy name matching for any command that takes a text argument:
  - Exact substring match first
  - Sequential character match (handles missing letters)
  - Edit distance ≤ 1 (handles 1-char typos)
  - If no match → fall back to showing a tap-to-select picker of all options

## Selection UX
- Selected option shows ✅ prefix on the button
- After selecting, edit the MESSAGE TEXT (not just the keyboard) to reflect the new state
- Block actions on past dates with a show_alert popup: "⛔ Can't log past dates."
- After completing all items in a session → send a summary with score % and streak 🔥

## Reminders (flexible)
- Store reminders in DB as rows with (user_id, label, time, type) — NOT hardcoded
- Config menu: dynamically lists all reminders, each with [Edit time] [🗑 Remove] buttons
- [➕ Add reminder] flow: ask for label → ask for time → save
- Scheduler runs every minute, matches user's local time (IANA timezone)

## Insights & Metrics
- Per-item streaks shown inline in /status
- Trend vs 7-day average: 📈 +X% or 📉 -X% or ➡️ on track
- /item <name> command: shows 28-day heatmap emoji grid + streak + personal best
  - Heatmap: 🟩=100% 🟨=50% 🟧=25% 🟥=skipped ⬜=not logged, 7 per row
- Weekly auto-report: every Sunday 8AM in user's timezone
- Missed-day nudge: at 9PM if zero logs → "⏰ Still time to log today!"

## Tech Stack (required)
- Node.js + TypeScript
- node-telegram-bot-api (NOT telegraf)
- Prisma ORM + SQLite (easy migration to Postgres)
- BullMQ + ioredis for scheduled jobs (in-memory fallback for dev)
- node-cron for minute-level scheduler

## Domain-specific details:
[describe your bot's purpose and domain here]
```

---

## Short Version

```
Telegram bot for [purpose].
Stack: Node.js + TypeScript + Prisma + BullMQ.
Commands: [list them].
All commands use inline keyboards. Store state in DB. Handle reminders with cron.
```
