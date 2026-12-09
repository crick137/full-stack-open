// Runs drizzle/0001_init.sql against DATABASE_URL.
// Usage: npm run db:migrate
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import pg from 'pg'

const { Pool } = pg

const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  console.error('DATABASE_URL is not set')
  process.exit(1)
}

const sqlPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'drizzle', '0001_init.sql')
const sql = readFileSync(sqlPath, 'utf8')

const pool = new Pool({ connectionString: databaseUrl })
try {
  await pool.query(sql)
  console.log('Migration applied: drizzle/0001_init.sql')
} finally {
  await pool.end()
}
