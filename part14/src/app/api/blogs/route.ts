import { desc, eq } from 'drizzle-orm'
import { NextResponse, type NextRequest } from 'next/server'
import { hashApiToken } from '@/lib/auth'
import { db, getUserByApiTokenHash } from '@/lib/db'
import { blogs } from '@/lib/schema'
import { blogSchema, formatIssues } from '@/lib/validation'

// Blog API with personal API token access (exercises 18-19).
// Authenticate with: Authorization: Bearer <token>

async function getTokenUser(request: NextRequest) {
  const header = request.headers.get('authorization')
  if (!header?.startsWith('Bearer ')) return null
  const token = header.slice('Bearer '.length).trim()
  if (!token) return null
  return getUserByApiTokenHash(hashApiToken(token))
}

export async function GET(request: NextRequest) {
  const user = await getTokenUser(request)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const rows = await db
    .select()
    .from(blogs)
    .where(eq(blogs.userId, user.id))
    .orderBy(desc(blogs.createdAt))
  return NextResponse.json(rows)
}

export async function POST(request: NextRequest) {
  const user = await getTokenUser(request)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body: unknown = await request.json().catch(() => null)
  const parsed = blogSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', fieldErrors: formatIssues(parsed.error) },
      { status: 400 },
    )
  }
  const [blog] = await db.insert(blogs).values({ ...parsed.data, userId: user.id }).returning()
  return NextResponse.json(blog, { status: 201 })
}
