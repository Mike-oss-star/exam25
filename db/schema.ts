import { pgTable, text, serial } from 'drizzle-orm/pg-core'

export const tasksTable = pgTable('articles', {
  id: serial().primaryKey(),
  name: text().notNull(),
  phone: text().notNull(),
  number: text().notNull(),
  time: text().notNull(),
})