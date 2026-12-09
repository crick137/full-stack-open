import { eq } from 'drizzle-orm'
import { NextResponse, type NextRequest } from 'next/server'
import { hashApiToken } from '@/lib/auth'
import { db, getUserByApiTokenHash } from '@/lib/db'
import { blogs } from '@/lib/schema'

// Single-blog API with personal API token access (exercises 18-19).
// GET is open to any valid token; DELETE is restricted to the owner.

async function getTokenUser(request: NextRequest) {
  const header = request.headers.get('authorization')
  if (!header?.startsWith('Bearer ')) return null
  const token = header.slice('Bearer '.length).trim()
  if (!token) return null
  return getUserByApiTokenHash(hashApiToken(token))
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getTokenUser(request)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const rows = await db.select().from(blogs).where(eq(blogs.id, id)).limit(1)
  if (!rows[0]) return NextResponse.json({ error: 'Blog not found' }, { status: 404 })
  return NextResponse.json(rows[0])
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getTokenUser(request)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const rows = await db.select().from(blogs).where(eq(blogs.id, id)).limit(1)
  if (!rows[0]) return NextResponse.json({ error: 'Blog not found' }, { status: 404 })
  if (rows[0].userId !== user.id) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  await db.delete(blogs).where(eq(blogs.id, id))
  return NextResponse.json({ message: 'Blog deleted' })
}
