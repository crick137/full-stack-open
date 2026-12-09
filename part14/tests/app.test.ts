import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test, { after, before, describe } from 'node:test'
import { fileURLToPath } from 'node:url'
import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import pg from 'pg'
import { generateApiToken, hashApiToken } from '../src/lib/auth'
import { db, getBlogById, getReadingList, getUserByApiTokenHash, listBlogs } from '../src/lib/db'
import { renderHomeMarkdown, renderMarkdown } from '../src/lib/markdown'
import { blogs, readingLists, users } from '../src/lib/schema'
import { blogSchema, loginSchema, registerSchema } from '../src/lib/validation'

// Run with: npm test (tsx --test). The database tests run only when
// DATABASE_URL is set (local Docker Postgres or the CI Postgres service).

describe('blog validation (exercise 13)', () => {
  test('accepts a valid blog and adds a scheme to a bare URL', () => {
    const parsed = blogSchema.safeParse({
      title: 'Test blog',
      author: 'Tester',
      url: 'example.com',
    })
    assert.equal(parsed.success, true)
    if (parsed.success) assert.equal(parsed.data.url, 'https://example.com')
  })

  test('rejects a blog without a title', () => {
    assert.equal(
      blogSchema.safeParse({ title: '', author: 'Tester', url: 'https://example.com' }).success,
      false,
    )
  })

  test('rejects an invalid URL', () => {
    assert.equal(
      blogSchema.safeParse({ title: 'T', author: 'A', url: 'not a url' }).success,
      false,
    )
  })

  test('rejects negative likes', () => {
    assert.equal(
      blogSchema.safeParse({ title: 'T', author: 'A', url: 'https://example.com', likes: -1 })
        .success,
      false,
    )
  })
})

describe('user registration validation (exercise 15)', () => {
  test('accepts a valid registration', () => {
    assert.equal(
      registerSchema.safeParse({ username: 'testuser', name: 'Test User', password: 'password123' })
        .success,
      true,
    )
  })

  test('rejects a username shorter than 3 characters', () => {
    assert.equal(
      registerSchema.safeParse({ username: 'ab', name: 'Test User', password: 'password123' })
        .success,
      false,
    )
  })

  test('rejects a password shorter than 8 characters', () => {
    assert.equal(
      registerSchema.safeParse({ username: 'testuser', name: 'Test User', password: 'short' })
        .success,
      false,
    )
  })

  test('rejects a username with spaces', () => {
    assert.equal(
      registerSchema.safeParse({ username: 'bad name', name: 'Test User', password: 'password123' })
        .success,
      false,
    )
  })

  test('login validation requires both fields', () => {
    assert.equal(loginSchema.safeParse({ username: '', password: '' }).success, false)
  })
})

describe('API tokens (exercises 18-19)', () => {
  test('generates a 64-character hex token', () => {
    const token = generateApiToken()
    assert.match(token, /^[0-9a-f]{64}$/)
    assert.notEqual(token, generateApiToken())
  })

  test('hashing is deterministic and distinguishes tokens', () => {
    const token = generateApiToken()
    assert.equal(hashApiToken(token), hashApiToken(token))
    assert.match(hashApiToken(token), /^[0-9a-f]{64}$/)
    assert.notEqual(hashApiToken(token), hashApiToken(generateApiToken()))
  })
})

describe('Markdown rendering (exercise 22)', () => {
  test('renders a heading to HTML', async () => {
    const html = await renderMarkdown('# Hello\n\nWorld')
    assert.ok(html.includes('<h1>Hello</h1>'))
  })

  test('renders the homepage markdown', async () => {
    const html = await renderHomeMarkdown()
    assert.ok(html.includes('Bloglist'))
  })
})

const databaseUrl = process.env.DATABASE_URL

if (databaseUrl) {
  describe('database (exercises 8, 20)', () => {
    let userId = ''
    let blogId = ''
    let importantBlogId = ''

    before(async () => {
      const sqlPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'drizzle', '0001_init.sql')
      const pool = new pg.Pool({ connectionString: databaseUrl })
      try {
        await pool.query(readFileSync(sqlPath, 'utf8'))
      } finally {
        await pool.end()
      }
      const username = `testuser_${Date.now()}`
      const passwordHash = await bcrypt.hash('password123', 10)
      const [user] = await db
        .insert(users)
        .values({ username, name: 'Test User', passwordHash })
        .returning()
      userId = user.id
      const [blog] = await db
        .insert(blogs)
        .values({ title: 'Test blog', author: 'Tester', url: 'https://example.com', userId })
        .returning()
      blogId = blog.id
      const [important] = await db
        .insert(blogs)
        .values({
          title: 'Important blog',
          author: 'Tester',
          url: 'https://example.com/important',
          important: true,
          userId,
        })
        .returning()
      importantBlogId = important.id
    })

    after(async () => {
      if (userId) await db.delete(users).where(eq(users.id, userId))
      await db.$client.end()
    })

    test('lists only important blogs when filtered (exercise 6)', async () => {
      const important = await listBlogs(true)
      assert.ok(important.length >= 1)
      assert.ok(important.every((blog) => blog.important))
      assert.ok(important.some((blog) => blog.id === importantBlogId))
      assert.ok(!important.some((blog) => blog.id === blogId))
    })

    test('finds a blog by id (exercise 3)', async () => {
      const blog = await getBlogById(blogId)
      assert.equal(blog?.title, 'Test blog')
    })

    test('rejects a duplicate username', async () => {
      const [existing] = await db.select().from(users).where(eq(users.id, userId))
      await assert.rejects(
        db.insert(users).values({ username: existing.username, name: 'Dup', passwordHash: 'x' }),
      )
    })

    test('reading list round-trips and cascades on blog delete (exercise 20)', async () => {
      const [extra] = await db
        .insert(blogs)
        .values({ title: 'Extra blog', author: 'Tester', url: 'https://example.com/extra', userId })
        .returning()
      const [entry] = await db
        .insert(readingLists)
        .values({ userId, blogId: extra.id })
        .returning()
      let list = await getReadingList(userId)
      assert.equal(list.length, 1)
      assert.equal(list[0].blog?.id, extra.id)
      assert.equal(list[0].read, false)
      await db.update(readingLists).set({ read: true }).where(eq(readingLists.id, entry.id))
      list = await getReadingList(userId)
      assert.equal(list[0].read, true)
      await db.delete(blogs).where(eq(blogs.id, extra.id))
      list = await getReadingList(userId)
      assert.equal(list.length, 0)
    })

    test('finds a user by API token hash (exercises 18-19)', async () => {
      const token = generateApiToken()
      await db.update(users).set({ apiTokenHash: hashApiToken(token) }).where(eq(users.id, userId))
      const found = await getUserByApiTokenHash(hashApiToken(token))
      assert.equal(found?.id, userId)
    })
  })
} else {
  test('database tests skipped (DATABASE_URL is not set)', () => {
    assert.ok(true)
  })
}
