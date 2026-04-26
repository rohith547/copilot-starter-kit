# Telegram Bot — Copilot Instructions

## Stack
- Node.js + TypeScript
- node-telegram-bot-api
- Prisma ORM + SQLite (→ Postgres in production)
- BullMQ + ioredis for job queues
- node-cron for scheduled tasks
- Docker + PM2 for deployment

## Structure
```
src/
  index.ts        — entry point (thin)
  bot.ts          — bot setup + command registration
  handlers/       — one file per command/flow
  services/       — business logic
  jobs/           — scheduled jobs + queue workers
  db/             — Prisma client + seed
prisma/
  schema.prisma
dist/             — compiled output (gitignored)
```

## Rules
- Register ALL commands via `bot.setMyCommands()` on startup
- Use inline keyboards for all user choices — never freeform text input
- All state persisted in DB — bot restarts cleanly
- Scheduled jobs stored in DB with (user_id, label, time, timezone)
- Scheduler runs every minute and matches jobs to current time
- All handlers wrapped in try/catch — no uncaught exceptions

## Commands
```bash
npm run dev              # development with hot reload
npm run build            # compile TypeScript
npm start                # run compiled output
npm test                 # run tests
npm run db:migrate       # apply migrations
npm run db:studio        # open Prisma Studio
```

## Environment
```
TELEGRAM_BOT_TOKEN=
DATABASE_URL=file:./dev.db
REDIS_URL=redis://localhost:6379   # optional for local dev
```
