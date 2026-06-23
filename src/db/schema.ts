import { mysqlTable, varchar, decimal, boolean, datetime, text, int } from 'drizzle-orm/mysql-core'
import { sql } from 'drizzle-orm'

// 1. Vouchers table
export const vouchers = mysqlTable('vouchers', {
  id: int('id').primaryKey().autoincrement(),
  code: varchar('code', { length: 50 }).notNull().unique(),
  serviceType: varchar('service_type', { length: 100 }).notNull(),
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  buyerName: varchar('buyer_name', { length: 255 }).notNull(),
  buyerEmail: varchar('buyer_email', { length: 255 }).notNull(),
  recipientName: varchar('recipient_name', { length: 255 }),
  message: text('message'),
  isRealized: boolean('is_realized').notNull().default(false),
  realizedAt: datetime('realized_at'),
  purchaseDate: datetime('purchase_date').notNull().default(sql`CURRENT_TIMESTAMP`),
  expiryDate: datetime('expiry_date').notNull(),
})

// 2. News/Promotions table
export const news = mysqlTable('news', {
  id: int('id').primaryKey().autoincrement(),
  title: varchar('title', { length: 255 }).notNull(),
  content: text('content').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  publishDate: datetime('publish_date').notNull().default(sql`CURRENT_TIMESTAMP`),
})

// 3. Settings table (For O nas, Cennik, Godziny otwarcia, etc.)
export const settings = mysqlTable('settings', {
  key: varchar('key', { length: 255 }).primaryKey(),
  value: text('value').notNull(),
})

// 4. Messages/Contact submissions table
export const messages = mysqlTable('messages', {
  id: int('id').primaryKey().autoincrement(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  phone: varchar('phone', { length: 50 }),
  eventType: varchar('event_type', { length: 100 }).notNull(), // e.g. 'urodziny', 'grupowa', 'kontakt'
  message: text('message').notNull(),
  eventDate: varchar('event_date', { length: 50 }), // optional date of event
  guestsCount: int('guests_count'), // optional guest count
  createdAt: datetime('created_at').notNull().default(sql`CURRENT_TIMESTAMP`),
})

export type Voucher = typeof vouchers.$inferSelect
export type NewVoucher = typeof vouchers.$inferInsert
export type NewsItem = typeof news.$inferSelect
export type NewNewsItem = typeof news.$inferInsert
export type Setting = typeof settings.$inferSelect
export type Message = typeof messages.$inferSelect
export type NewMessage = typeof messages.$inferInsert
