import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'CargoFlow - Global Cargo Tracking Solutions',
  description: 'Track your shipments in real-time with our advanced cargo tracking platform. Experience seamless logistics management.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}