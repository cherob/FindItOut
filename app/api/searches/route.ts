import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { searches } from '@/lib/db/schema'
import { generateText } from 'ai'
import { desc, eq } from 'drizzle-orm'

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session?.user) return Response.json({ error: 'Sign in to view your searches.' }, { status: 401 })
  const items = await db.select().from(searches).where(eq(searches.userId, session.user.id)).orderBy(desc(searches.createdAt)).limit(50)
  return Response.json(items)
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session?.user) return Response.json({ error: 'Sign in to ask a question.' }, { status: 401 })
  let body: unknown
  try { body = await request.json() } catch { return Response.json({ error: 'Invalid request.' }, { status: 400 }) }
  const question = typeof body === 'object' && body !== null && 'question' in body && typeof body.question === 'string' ? body.question.trim() : ''
  if (!question || question.length > 4000) return Response.json({ error: 'Enter a question of up to 4,000 characters.' }, { status: 400 })
  try {
    const result = await generateText({
      model: 'google/gemini-2.5-flash',
      system: 'You are FindItOut, a helpful assistant for developers. Answer clearly and accurately, using code examples when useful. Be honest about uncertainty. You do not have access to live web search; do not invent sources or claim to have browsed.',
      prompt: question,
      maxOutputTokens: 2000,
    })
    if (!result.text.trim()) throw new Error('Empty response')
    const [item] = await db.insert(searches).values({ id: crypto.randomUUID(), userId: session.user.id, question, answer: result.text }).returning()
    return Response.json(item)
  } catch (error) {
    console.error('Search failed:', error)
    return Response.json({ error: 'Could not generate an answer. Please try again.' }, { status: 500 })
  }
}
