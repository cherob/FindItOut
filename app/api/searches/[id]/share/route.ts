import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { searches } from '@/lib/db/schema'
import { and, eq } from 'drizzle-orm'

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session?.user) return Response.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const [item] = await db.select().from(searches).where(and(eq(searches.id, id), eq(searches.userId, session.user.id))).limit(1)
  if (!item) return Response.json({ error: 'Not found' }, { status: 404 })
  if (item.shareId) return Response.json({ shareId: item.shareId })
  const shareId = crypto.randomUUID()
  await db.update(searches).set({ shareId }).where(and(eq(searches.id, id), eq(searches.userId, session.user.id)))
  return Response.json({ shareId })
}
