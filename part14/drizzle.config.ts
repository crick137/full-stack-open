import { defineConfig } from 'drizzle-kit'

// Drizzle Kit configuration (exercise 8). The connection string comes
// from the environment only -- never hard-code it here.
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/lib/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? '',
  },
})
