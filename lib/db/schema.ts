import { pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export const searches = pgTable('searches', {
  id: text('id').primaryKey(),
  userId: text('userId').notNull(),
  question: text('question').notNull(),
  answer: text('answer').notNull(),
  shareId: text('shareId'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})
