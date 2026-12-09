import { and, eq } from 'drizzle-orm'
import { NextResponse, type NextRequest } from 'next/server'
import { hashApiToken } from '@/lib/auth'
import { db, getReadingList, getUserByApiTokenHash } from '@/lib/db'
import { readingLists } from '@/lib/schema'

// Reading-list API with personal API token access (exercises 20-21).
// GET lists entries, POST adds a blog, PATCH marks read/unread,
// DELETE removes an entry (?id=...).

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
  return NextResponse.json(await getReadingList(user.id))
}

export async function POST(request: NextRequest) {
  const user = await getTokenUser(request)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = (await request.json().catch(() => null)) as { blogId?: unknown } | null
  if (typeof body?.blogId !== 'string' || !body.blogId) {
    return NextResponse.json({ error: 'blogId is required' }, { status: 400 })
  }
  const [entry] = await db
    .insert(readingLists)
    .values({ userId: user.id, blogId: body.blogId })
    .onConflictDoNothing({ target: [readingLists.userId, readingLists.blogId] })
    .returning()
  if (!entry) return NextResponse.json({ message: 'Already in reading list' })
  return NextResponse.json(entry, { status: 201 })
}

export async function PATCH(request: NextRequest) {
  const user = await getTokenUser(request)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = (await request.json().catch(() => null)) as { id?: unknown; read?: unknown } | null
  if (typeof body?.id !== 'string' || typeof body?.read !== 'boolean') {
    return NextResponse.json({ error: 'id and read are required' }, { status: 400 })
  }
  const [updated] = await db
    .update(readingLists)
    .set({ read: body.read })
    .where(and(eq(readingLists.id, body.id), eq(readingLists.userId, user.id)))
    .returning()
  if (!updated) return NextResponse.json({ error: 'Reading list entry not found' }, { status: 404 })
  return NextResponse.json(updated)
}

export async function DELETE(request: NextRequest) {
  const user = await getTokenUser(request)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const id = request.nextUrl.searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'id query parameter is required' }, { status: 400 })
  await db
    .delete(readingLists)
    .where(and(eq(readingLists.id, id), eq(readingLists.userId, user.id)))
  return NextResponse.json({ message: 'Removed from reading list' })
}
