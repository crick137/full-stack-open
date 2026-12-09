import { desc, eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import { blogs, readingLists, users } from './schema'

// Drizzle ORM + node-postgres pool (exercise 8). The connection string
// comes from DATABASE_URL only -- never hard-code it.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL ?? '',
})

export const db = drizzle(pool)

export async function getUserByUsername(username: string) {
  const rows = await db.select().from(users).where(eq(users.username, username)).limit(1)
  return rows[0]
}

export async function getUserById(id: string) {
  const rows = await db.select().from(users).where(eq(users.id, id)).limit(1)
  return rows[0]
}

export async function getUserByApiTokenHash(apiTokenHash: string) {
  const rows = await db.select().from(users).where(eq(users.apiTokenHash, apiTokenHash)).limit(1)
  return rows[0]
}

export async function listUsers() {
  return db.select().from(users).orderBy(users.username)
}

export async function listBlogs(importantOnly = false) {
  const query = db
    .select({
      id: blogs.id,
      title: blogs.title,
      author: blogs.author,
      url: blogs.url,
      likes: blogs.likes,
      important: blogs.important,
      userId: blogs.userId,
      createdAt: blogs.createdAt,
      username: users.username,
    })
    .from(blogs)
    .leftJoin(users, eq(blogs.userId, users.id))
    .orderBy(desc(blogs.createdAt))
  return importantOnly ? query.where(eq(blogs.important, true)) : query
}

export async function getBlogById(id: string) {
  const rows = await db
    .select({
      id: blogs.id,
      title: blogs.title,
      author: blogs.author,
      url: blogs.url,
      likes: blogs.likes,
      important: blogs.important,
      userId: blogs.userId,
      createdAt: blogs.createdAt,
      username: users.username,
    })
    .from(blogs)
    .leftJoin(users, eq(blogs.userId, users.id))
    .where(eq(blogs.id, id))
    .limit(1)
  return rows[0]
}

export async function getBlogsByUser(userId: string) {
  return db
    .select()
    .from(blogs)
    .where(eq(blogs.userId, userId))
    .orderBy(desc(blogs.createdAt))
}

export type ReadingListItem = {
  id: string
  read: boolean
  createdAt: Date
  blog: {
    id: string
    title: string
    author: string
    url: string
    likes: number
    important: boolean
  } | null
}

export async function getReadingList(userId: string): Promise<ReadingListItem[]> {
  const rows = await db
    .select({
      id: readingLists.id,
      read: readingLists.read,
      createdAt: readingLists.createdAt,
      blogId: blogs.id,
      blogTitle: blogs.title,
      blogAuthor: blogs.author,
      blogUrl: blogs.url,
      blogLikes: blogs.likes,
      blogImportant: blogs.important,
    })
    .from(readingLists)
    .leftJoin(blogs, eq(readingLists.blogId, blogs.id))
    .where(eq(readingLists.userId, userId))
    .orderBy(desc(readingLists.createdAt))
  return rows.map((row) => ({
    id: row.id,
    read: row.read,
    createdAt: row.createdAt,
    blog: row.blogId
      ? {
          id: row.blogId,
          title: row.blogTitle ?? '',
          author: row.blogAuthor ?? '',
          url: row.blogUrl ?? '',
          likes: row.blogLikes ?? 0,
          important: row.blogImportant ?? false,
        }
      : null,
  }))
}
