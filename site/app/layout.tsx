import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Copilot Starter Kit — Ship Apps in Hours, Not Days',
  description:
    'The exact GitHub Copilot setup used to build 79 apps in 2 months. Battle-tested instructions, production prompts, and app templates. Free & open source.',
  openGraph: {
    title: 'Copilot Starter Kit — 79 Apps. 2 Months. One Setup.',
    description:
      'The exact GitHub Copilot setup used to build 79 apps in 2 months. Copy it. Use it. Ship faster.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Copilot Starter Kit — 79 Apps. 2 Months. One Setup.',
    description:
      'The exact GitHub Copilot setup used to build 79 apps in 2 months. Free & open source.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
