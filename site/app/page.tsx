'use client'

import { useState } from 'react'

const GITHUB_REPO = 'https://github.com/rohith547/copilot-starter-kit'

const stats = [
  { number: '50+', label: 'Apps Built', suffix: '' },
  { number: '2', label: 'Months', suffix: '' },
  { number: '1', label: 'Setup File', suffix: '' },
  { number: '∞', label: 'Possible', suffix: '' },
]

const kitItems = [
  {
    icon: '🧠',
    title: 'Copilot Instructions',
    description:
      'One file that makes GitHub Copilot dramatically smarter — better code quality, correct error handling, your stack rules, and no scope creep.',
    file: '.github/copilot-instructions.md',
    tag: 'Most Important',
    tagColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  },
  {
    icon: '💬',
    title: 'Production Prompts',
    description:
      '10+ battle-tested prompts for building, debugging, reviewing, and shipping. Copy → fill in → paste. Works with Copilot chat, Claude, or any LLM.',
    file: 'prompts/',
    tag: 'Copy-Paste Ready',
    tagColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  },
  {
    icon: '📐',
    title: 'App Templates',
    description:
      'Production-ready starting points for Next.js, FastAPI, and Telegram bots — each with the right CLAUDE.md, folder structure, and stack rules pre-configured.',
    file: 'templates/',
    tag: '3 Stacks',
    tagColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  },
]

const apps = [
  { name: 'CommandCore', desc: 'Telegram-first AI control center for Raspberry Pi', emoji: '🤖', stack: 'Node.js + Prisma', url: 'https://github.com/rohith547/commandcore' },
  { name: 'Follow the Money', desc: 'Track politician & executive stock trades', emoji: '💰', stack: 'React + Vite', url: 'https://github.com/rohith547/follow-the-money' },
  { name: 'Insider Tracker', desc: 'SEC Form 4 insider buying — who\'s buying their own stock?', emoji: '🔍', stack: 'React + Vite', url: 'https://github.com/rohith547/insider-tracker' },
  { name: 'Macro Pulse', desc: 'World-class macro dashboard with 5 composite health scores', emoji: '📈', stack: 'FastAPI + React', url: 'https://github.com/rohith547/macro-pulse' },
  { name: 'Market Pulse', desc: 'Macro & crypto market dashboard', emoji: '📊', stack: 'FastAPI + React', url: 'https://github.com/rohith547/market-pulse' },
  { name: 'Earnings Pulse', desc: 'Earnings calendar, beat/miss tracker', emoji: '📅', stack: 'React + Vite', url: 'https://github.com/rohith547/earnings-pulse' },
  { name: 'Fed Watch', desc: 'Federal Reserve policy tracker & rate probability', emoji: '🏦', stack: 'React + Vite', url: 'https://github.com/rohith547/fed-watch' },
  { name: 'GovData AI', desc: 'AI search for US unclaimed property — free money finder', emoji: '🏛️', stack: 'Python + AI', url: 'https://github.com/rohith547/govdata-ai' },
  { name: 'HabitPilot', desc: 'Habit tracking with streaks & insights', emoji: '✅', stack: 'React + Node.js', url: 'https://github.com/rohith547/habitpilot' },
  { name: 'Auction Radar', desc: 'Telegram bot hunting baby/infant deals on eBay', emoji: '🔔', stack: 'Node.js + Telegram', url: 'https://github.com/rohith547/auctionradar' },
  { name: 'Smart Money 13F', desc: 'Track hedge fund 13F filings & big money moves', emoji: '🧠', stack: 'React + Vite', url: 'https://github.com/rohith547/smart-money-13f' },
  { name: 'Status', desc: 'Uptime monitoring for all projects', emoji: '🟢', stack: 'Shell + GitHub Pages', url: 'https://github.com/rohith547/status' },
]

const steps = [
  {
    step: '01',
    title: 'Clone or Template',
    description: 'Click "Use this template" on GitHub to create your repo with all the setup files included.',
    code: 'gh repo create my-app --template rohith547/copilot-starter-kit',
  },
  {
    step: '02',
    title: 'Open in VS Code',
    description: 'GitHub Copilot automatically reads `.github/copilot-instructions.md` — no extra setup needed.',
    code: 'code . && # Copilot picks up instructions automatically',
  },
  {
    step: '03',
    title: 'Copy a Prompt & Build',
    description: 'Open any prompt from the `prompts/` folder, fill in your app details, paste into Copilot chat.',
    code: 'cat prompts/coding/build-app.md | pbcopy # paste into Copilot',
  },
]

const linkedinPost = `I built 50+ apps in 2 months using GitHub Copilot.

Not because I'm a 10x developer.
Because I had the right setup.

Here's what actually made the difference:

1️⃣ A single instructions file (.github/copilot-instructions.md) that tells Copilot exactly how to write code in your project — error handling, stack rules, no scope creep.

2️⃣ Copy-paste prompts for building, debugging, and reviewing. Not vague. Specific enough that Copilot gives you production-ready output on the first try.

3️⃣ App templates with the right structure pre-configured — Next.js, FastAPI, Telegram bots.

I've open-sourced the whole setup.
Free to clone. Free to use. Forever.

50+ apps later, I can tell you: the setup matters more than the skill.

👇 GitHub link in comments — star it if this saves you time.

#GitHubCopilot #OpenSource #BuildInPublic #AITools #Developer`

export default function Home() {
  const [copied, setCopied] = useState(false)
  const [postCopied, setPostCopied] = useState(false)

  const copyInstall = () => {
    navigator.clipboard.writeText(
      'mkdir -p .github && curl -o .github/copilot-instructions.md https://raw.githubusercontent.com/rohith547/copilot-starter-kit/main/.github/copilot-instructions.md'
    )
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const copyPost = () => {
    navigator.clipboard.writeText(linkedinPost)
    setPostCopied(true)
    setTimeout(() => setPostCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#e6edf3] overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0d1117]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-mono text-sm text-[#8b949e]">
            <span className="text-purple-400">~/</span>copilot-starter-kit
          </span>
          <a
            href={GITHUB_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            GitHub
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            Free & open source
          </div>

          <h1 className="text-6xl sm:text-8xl font-black tracking-tight mb-6 leading-none">
            <span className="gradient-text">50+ Apps.</span>
            <br />
            <span className="text-[#e6edf3]">2 Months.</span>
            <br />
            <span className="text-[#8b949e]">One Setup.</span>
          </h1>

          <p className="text-xl text-[#8b949e] max-w-2xl mx-auto mb-12 leading-relaxed">
            The exact GitHub Copilot configuration, prompts, and templates used to ship{' '}
            <span className="text-[#e6edf3] font-semibold">50+ production apps</span> in 2 months.
            <br />
            Clone it. Use it. Ship faster.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`${GITHUB_REPO}/generate`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-lg transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
            >
              🚀 Use this template
            </a>
            <button
              onClick={copyInstall}
              className="px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 font-mono text-sm transition-all duration-200"
            >
              {copied ? '✅ Copied!' : '$ copy install command'}
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-5xl font-black gradient-text mb-2">
                {stat.number}{stat.suffix}
              </div>
              <div className="text-[#8b949e] text-sm font-medium uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What's inside */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What&apos;s inside</h2>
            <p className="text-[#8b949e] text-lg max-w-xl mx-auto">
              Three tools that work together to turn GitHub Copilot from a code completer into a production engineer.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {kitItems.map((item) => (
              <div key={item.title} className="gradient-border p-6 hover:glow-purple transition-all duration-300">
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${item.tagColor}`}>
                    {item.tag}
                  </span>
                </div>
                <p className="text-[#8b949e] text-sm leading-relaxed mb-4">{item.description}</p>
                <code className="text-xs text-purple-400 font-mono bg-purple-500/10 px-2 py-1 rounded">
                  {item.file}
                </code>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How it works</h2>
            <p className="text-[#8b949e] text-lg">Three steps from zero to shipping.</p>
          </div>

          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step.step} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-mono text-sm font-bold">
                  {step.step}
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-[#8b949e] mb-3">{step.description}</p>
                  <pre className="bg-[#161b22] border border-white/10 rounded-lg px-4 py-3 text-sm font-mono text-emerald-400 overflow-x-auto">
                    {step.code}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apps built */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Built with this kit</h2>
            <p className="text-[#8b949e] text-lg">Real apps. All public. All free to clone and use.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {apps.map((app) => (
              <a
                key={app.name}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 hover:bg-white/[0.06] transition-all duration-200 group"
              >
                <div className="text-3xl mb-3">{app.emoji}</div>
                <h3 className="font-bold mb-1 group-hover:text-purple-300 transition-colors">{app.name}</h3>
                <p className="text-[#8b949e] text-sm mb-3">{app.desc}</p>
                <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2 py-1 rounded">
                  {app.stack}
                </span>
              </a>
            ))}
          </div>

          <p className="text-center text-[#8b949e] mt-8 text-sm">
            All apps on{' '}
            <a href="https://github.com/rohith547" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline">
              github.com/rohith547
            </a>
            {' '}— free to clone, fork, and use.
          </p>
        </div>
      </section>

      {/* LinkedIn Post Generator */}
      <section className="py-24 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Your LinkedIn post</h2>
            <p className="text-[#8b949e] text-lg">
              Built something with this kit? Here&apos;s a post template. Copy it. Post it. Tag us.
            </p>
          </div>

          <div className="gradient-border p-6 relative">
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500" />
              <div>
                <div className="font-semibold text-sm">You</div>
                <div className="text-[#8b949e] text-xs">Following • Now</div>
              </div>
            </div>
            <pre className="text-sm text-[#e6edf3] whitespace-pre-wrap leading-relaxed font-sans">
              {linkedinPost}
            </pre>
            <button
              onClick={copyPost}
              className="mt-6 w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold transition-all duration-200"
            >
              {postCopied ? '✅ Copied to clipboard!' : '📋 Copy this post'}
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-5xl font-black mb-6">
            <span className="gradient-text">Ship faster.</span>
            <br />
            Starting now.
          </h2>
          <p className="text-[#8b949e] text-lg mb-10">
            Free. Open source. No sign-up. Just clone and build.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`${GITHUB_REPO}/generate`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold text-lg transition-all duration-200 hover:scale-105"
            >
              🚀 Use this template
            </a>
            <a
              href={GITHUB_REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 font-semibold text-lg transition-all duration-200"
            >
              ⭐ Star on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[#8b949e] text-sm">
          <span>Built with GitHub Copilot. Open source. MIT License.</span>
          <a
            href={GITHUB_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            github.com/rohith547/copilot-starter-kit →
          </a>
        </div>
      </footer>
    </main>
  )
}
