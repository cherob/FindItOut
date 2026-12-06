import { integer, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export const searches = pgTable('searches', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  question: text('question').notNull(),
  answer: text('answer').notNull(),
  shareId: text('shareId'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const searchRateLimits = pgTable('search_rate_limits', {
  key: text('key').primaryKey(),
  count: integer('count').notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
})
