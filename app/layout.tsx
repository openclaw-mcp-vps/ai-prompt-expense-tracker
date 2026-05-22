import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Prompt Expense Tracker — Track AI API Costs Per Project & Client',
  description: 'Monitor OpenAI, Anthropic, and other AI API token usage and costs per project, client, or feature. Budget alerts, real-time dashboards, and webhook notifications for AI-powered agencies and freelancers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f27c9e5c-bdce-49d9-81da-a206bcad5d81"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
