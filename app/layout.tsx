import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Incident Playbook Executor — Guided Incident Response',
  description: 'Step-by-step incident response playbooks with automated status updates, stakeholder notifications, and post-mortem templates for DevOps and SRE teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c303933a-c9cf-4ede-966e-c7e0badf5259"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
