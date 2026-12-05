import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WorkPilot AI — Work reports made simple',
  description: 'Create professional work reports, material lists and quotes with AI.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
