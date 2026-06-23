import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as schema from './schema'

const connectionString = process.env.DATABASE_URL || 'mysql://root:password@127.0.0.1:3306/driftpark'

const globalForDb = globalThis as unknown as {
  conn: mysql.Pool | undefined
}

const conn = globalForDb.conn ?? mysql.createPool({
  uri: connectionString,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

if (process.env.NODE_ENV !== 'production') globalForDb.conn = conn

// In this version of drizzle-orm, standard mysql2 driver requires "mode: 'default'"
export const db = drizzle(conn, { schema, mode: 'default' })
export * as schema from './schema'
