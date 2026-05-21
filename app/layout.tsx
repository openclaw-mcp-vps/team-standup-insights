import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Team Standup Insights — Extract insights from daily standup meetings',
  description: 'Analyzes standup meeting transcripts to identify blockers, track velocity trends, and suggest process improvements. Built for engineering managers, scrum masters, and team leads.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="19de1530-0d0a-4c08-a88a-50667be61e34"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
