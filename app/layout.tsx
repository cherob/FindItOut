import type { Metadata, Viewport } from 'next'
import { Geist, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const sans = Geist({ subsets: ['latin'], variable: '--font-geist' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })

export const metadata: Metadata = {
  title: 'FindItOut — Search, build, understand',
  description: 'Ask developer questions, share what you learn, and explore a vision for a decentralized developer network.',
}
export const viewport: Viewport = { themeColor: '#f8f9fb' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${sans.variable} ${jakarta.variable} bg-background`}><body className="font-sans">{children}</body></html>
}
