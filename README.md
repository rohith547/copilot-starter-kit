# 🚀 Copilot Starter Kit

> The exact setup I used to ship **79 apps in 2 months** with GitHub Copilot.

[![GitHub Stars](https://img.shields.io/github/stars/yourusername/copilot-starter-kit?style=for-the-badge&color=yellow)](https://github.com/yourusername/copilot-starter-kit/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)
[![Template](https://img.shields.io/badge/GitHub-Template-blue?style=for-the-badge&logo=github)](https://github.com/yourusername/copilot-starter-kit/generate)

---

## The Story

I started using GitHub Copilot in February 2026.

By April, I had shipped **79 apps**. Finance dashboards. Telegram bots. AI tools. Kids tutors. Real-time market trackers. All free. All open source.

Not because I'm special. Because I had the right setup.

This repo is that setup. **Clone it. Use it. Ship faster.**

---

## What's Inside

| Folder | What it gives you |
|--------|------------------|
| `.github/copilot-instructions.md` | Battle-tested Copilot behavior rules — the single file that makes Copilot 10x better |
| `prompts/planning/` | How to scope an MVP, how to end each coding session |
| `prompts/coding/` | How to build, debug, review, and ship production code |
| `prompts/ui/` | How to build professional React components every time |
| `prompts/suggestions/` | How to capture lessons at the end of every session |
| `templates/nextjs/` | Next.js + Tailwind v4 + Vitest production template |
| `templates/fastapi/` | FastAPI + Python production template |
| `templates/telegram-bot/` | Production Telegram bot template (Node.js + Prisma + BullMQ) |
| `CLAUDE.md` | Same instructions for Claude Code users |

---

## Quick Start

**Option 1: Use as GitHub Template**

Click **"Use this template"** → create your repo → start building.

**Option 2: Clone directly**

```bash
git clone https://github.com/yourusername/copilot-starter-kit.git my-app
cd my-app
rm -rf .git && git init
```

**Option 3: Just grab the Copilot instructions**

```bash
mkdir -p .github
curl -o .github/copilot-instructions.md \
  https://raw.githubusercontent.com/yourusername/copilot-starter-kit/main/.github/copilot-instructions.md
```

---

## The Single Most Important File

Copy `.github/copilot-instructions.md` into any project and Copilot immediately:

- Stops writing bloated code
- Handles errors instead of ignoring them
- Asks before making big changes
- Writes tests it can actually verify
- Uses your stack correctly

This one file is responsible for more productivity gains than anything else in this kit.

---

## Apps Built With This Kit

| App | What it does | Stack |
|-----|-------------|-------|
| CommandCore | Telegram-first AI control center for Raspberry Pi | Node.js + Prisma + BullMQ |
| Market Pulse | Real-time macro + sentiment dashboard | FastAPI + React + FRED API |
| Insider Tracker | SEC Form 4 insider trading dashboard | React + Vite |
| InterviewEdge | AI mock interview coach | Next.js |
| LinkedIn Pilot | AI LinkedIn post automation | Node.js |
| Kids ESL Helper | Offline AI tutor for kids learning English | Ollama + LlamaIndex |
| Free Claude Code | Use Claude Code for free via NVIDIA NIM | Python + FastAPI |
| Personal Agent | Private Telegram personal AI assistant | Python + Docker |

...and 71 more.

---

## How to Use the Prompts

The `prompts/` folder is a library of copy-paste prompts that work with GitHub Copilot chat, Claude, or any LLM.

**Start an app:**
```
# Copy prompts/coding/build-app.md → fill in [brackets] → paste into Copilot chat
```

**Debug something:**
```
# Copy prompts/coding/debug.md → describe your bug → paste into Copilot chat
```

**End your session:**
```
# Copy prompts/suggestions/end-of-day.md → describe today → capture lessons
```

---

## Contributing

Found a better prompt? Improved the Copilot instructions? PRs welcome.

1. Fork this repo
2. Create a branch: `git checkout -b improve/prompt-name`
3. Make your change
4. PR with one sentence explaining what improved

---

## License

MIT — use it for anything. Star it if it helps you ship faster. ⭐

---

<p align="center">
  <strong>Built in 2 months. Refined across 79 apps. Yours to use free forever.</strong>
  <br><br>
  <a href="https://github.com/yourusername/copilot-starter-kit/generate">🚀 Use this template</a>
  ·
  <a href="https://yourusername.github.io/copilot-starter-kit">🌐 Landing page</a>
  ·
  <a href="https://www.linkedin.com/in/yourprofile">💼 LinkedIn</a>
</p>
