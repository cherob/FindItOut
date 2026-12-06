import { db } from '@/lib/db'
import { searches } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function SharedSearch({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [item] = await db.select({ question: searches.question, answer: searches.answer }).from(searches).where(eq(searches.shareId, id)).limit(1)
  if (!item) notFound()
  return <main className="shared-page"><Link className="shared-brand" href="/">finditout<span>.</span></Link><p className="eyebrow">A SHARED ANSWER</p><h1>{item.question}</h1><div className="answer-card"><p className="answer-label">FINDITOUT ANSWER</p><div className="answer-text">{item.answer}</div></div><p className="search-hint">AI answers can make mistakes. Check important details.</p><Link className="auth-submit" href="/">Ask your own question</Link></main>
}
