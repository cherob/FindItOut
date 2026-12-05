import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const sans = Geist({ subsets: ['latin'], variable: '--font-geist' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'FindItOut — Search, build, understand',
  description: 'A developer search workspace for finding answers and building together.',
}
export const viewport: Viewport = { themeColor: '#f8f9fb' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${sans.variable} ${mono.variable} bg-background`}><body className="font-sans">{children}</body></html>
}
