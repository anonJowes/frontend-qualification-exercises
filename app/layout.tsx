import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Members Management',
  description: 'Application for managing members',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
