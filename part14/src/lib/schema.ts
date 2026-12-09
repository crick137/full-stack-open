import { boolean, index, integer, pgTable, timestamp, uniqueIndex, uuid, varchar } from 'drizzle-orm/pg-core'

// Drizzle ORM schema (exercise 8). Mirrors drizzle/0001_init.sql.

export const users = pgTable(
  'users',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    username: varchar('username', { length: 30 }).notNull(),
    name: varchar('name', { length: 100 }).notNull(),
    passwordHash: varchar('password_hash', { length: 255 }).notNull(),
    // SHA-256 hash of the personal API token (exercises 18-19).
    // The raw token is only shown once, when it is generated.
    apiTokenHash: varchar('api_token_hash', { length: 64 }),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [uniqueIndex('users_username_unique').on(table.username)],
)

export const blogs = pgTable(
  'blogs',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    title: varchar('title', { length: 200 }).notNull(),
    author: varchar('author', { length: 100 }).notNull(),
    url: varchar('url', { length: 500 }).notNull(),
    likes: integer('likes').default(0).notNull(),
    important: boolean('important').default(false).notNull(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [index('blogs_user_id_idx').on(table.userId)],
)

export const readingLists = pgTable(
  'reading_lists',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    blogId: uuid('blog_id')
      .notNull()
      .references(() => blogs.id, { onDelete: 'cascade' }),
    read: boolean('read').default(false).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
  },
  (table) => [
    index('reading_lists_user_id_idx').on(table.userId),
    uniqueIndex('reading_lists_user_blog_unique').on(table.userId, table.blogId),
  ],
)

export type User = typeof users.$inferSelect
export type Blog = typeof blogs.$inferSelect
export type ReadingListEntry = typeof readingLists.$inferSelect
