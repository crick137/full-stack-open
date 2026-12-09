'use server'

import bcrypt from 'bcryptjs'
import { and, eq, sql } from 'drizzle-orm'
import { AuthError } from 'next-auth'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { auth, generateApiToken, hashApiToken, signIn, signOut } from './auth'
import { db, getUserByUsername } from './db'
import { blogs, readingLists, users } from './schema'
import { blogSchema, formatIssues, loginSchema, registerSchema } from './validation'

// Server Actions (App Router mutations) for blogs, users, login,
// registration, API tokens and the reading list.

export type ActionState =
  | {
      error?: string
      fieldErrors?: Record<string, string>
      message?: string
      /** Raw API token, shown to the user exactly once. */
      token?: string
    }
  | undefined

async function requireUser() {
  const session = await auth()
  if (!session?.user) redirect('/login')
  return session.user
}

// --- Blogs (exercises 2, 4, 5, 6) ---

export async function createBlog(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser()
  const parsed = blogSchema.safeParse({
    title: formData.get('title'),
    author: formData.get('author'),
    url: formData.get('url'),
    likes: formData.get('likes') ?? 0,
    important: formData.get('important') === 'on',
  })
  if (!parsed.success) {
    return { error: 'Please fix the errors below.', fieldErrors: formatIssues(parsed.error) }
  }
  await db.insert(blogs).values({ ...parsed.data, userId: user.id })
  revalidatePath('/blogs')
  redirect('/blogs')
}

export async function deleteBlog(formData: FormData) {
  const user = await requireUser()
  const id = String(formData.get('id') ?? '')
  const blog = await db.select().from(blogs).where(eq(blogs.id, id)).limit(1)
  if (!blog[0]) redirect('/blogs')
  if (blog[0].userId !== user.id) redirect(`/blogs/${id}`)
  await db.delete(blogs).where(eq(blogs.id, id))
  revalidatePath('/blogs')
  redirect('/blogs')
}

export async function likeBlog(formData: FormData) {
  const id = String(formData.get('id') ?? '')
  await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, id))
  revalidatePath('/blogs')
  revalidatePath(`/blogs/${id}`)
}

export async function toggleImportant(formData: FormData) {
  const user = await requireUser()
  const id = String(formData.get('id') ?? '')
  const blog = await db.select().from(blogs).where(eq(blogs.id, id)).limit(1)
  if (!blog[0] || blog[0].userId !== user.id) redirect(`/blogs/${id}`)
  await db.update(blogs).set({ important: !blog[0].important }).where(eq(blogs.id, id))
  revalidatePath('/blogs')
  revalidatePath(`/blogs/${id}`)
}

// --- Registration & login (exercises 11, 12, 15) ---

export async function registerUser(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = registerSchema.safeParse({
    username: formData.get('username'),
    name: formData.get('name'),
    password: formData.get('password'),
  })
  if (!parsed.success) {
    return { error: 'Please fix the errors below.', fieldErrors: formatIssues(parsed.error) }
  }
  const existing = await getUserByUsername(parsed.data.username)
  if (existing) {
    return { error: 'Username is already taken.', fieldErrors: { username: 'Username is already taken' } }
  }
  const passwordHash = await bcrypt.hash(parsed.data.password, 10)
  await db.insert(users).values({ ...parsed.data, passwordHash })
  redirect('/login?registered=1')
}

export async function loginUser(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    username: formData.get('username'),
    password: formData.get('password'),
  })
  if (!parsed.success) {
    return { error: 'Please fix the errors below.', fieldErrors: formatIssues(parsed.error) }
  }
  try {
    await signIn('credentials', { ...parsed.data, redirectTo: '/my-page' })
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: 'Invalid username or password.' }
    }
    throw error
  }
}

export async function logout() {
  await signOut({ redirectTo: '/' })
}

// --- API token (exercises 18-19) ---

export async function generateToken(): Promise<ActionState> {
  const user = await requireUser()
  const token = generateApiToken()
  await db.update(users).set({ apiTokenHash: hashApiToken(token) }).where(eq(users.id, user.id))
  revalidatePath('/my-page')
  return {
    message: 'New API token generated. Copy it now -- it will not be shown again.',
    token,
  }
}

// --- Reading list (exercises 20-21) ---

export async function addToReadingList(formData: FormData) {
  const user = await requireUser()
  const blogId = String(formData.get('blogId') ?? '')
  await db
    .insert(readingLists)
    .values({ userId: user.id, blogId })
    .onConflictDoNothing({ target: [readingLists.userId, readingLists.blogId] })
  revalidatePath('/my-page')
  revalidatePath(`/blogs/${blogId}`)
}

export async function removeFromReadingList(formData: FormData) {
  const user = await requireUser()
  const id = String(formData.get('id') ?? '')
  await db
    .delete(readingLists)
    .where(and(eq(readingLists.id, id), eq(readingLists.userId, user.id)))
  revalidatePath('/my-page')
}

export async function setReadingListRead(formData: FormData) {
  const user = await requireUser()
  const id = String(formData.get('id') ?? '')
  const read = formData.get('read') === 'true'
  await db.update(readingLists).set({ read }).where(and(eq(readingLists.id, id), eq(readingLists.userId, user.id)))
  revalidatePath('/my-page')
}
