import Link from 'next/link'
import { notFound } from 'next/navigation'
import { addToReadingList, deleteBlog, likeBlog, toggleImportant } from '@/lib/actions'
import { auth } from '@/lib/auth'
import { getBlogById } from '@/lib/db'

// Single blog view (exercise 3) with liking, reading-list support,
// important toggling and deletion for the blog owner (exercise 4).
export const dynamic = 'force-dynamic'

export default async function BlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const blog = await getBlogById(id)
  if (!blog) notFound()

  const session = await auth()
  const isOwner = session?.user?.id === blog.userId

  return (
    <div>
      <p>
        <Link href="/blogs">← Back to blogs</Link>
      </p>
      <article className="card">
        <h1>{blog.title}</h1>
        <p className="blog-meta">
          by {blog.author} · {blog.likes} likes · added by {blog.username ?? 'unknown'}
          {blog.important && <span className="badge">Important</span>}
        </p>
        <p>
          <a href={blog.url} target="_blank" rel="noreferrer">
            {blog.url}
          </a>
        </p>
        <div className="actions-row">
          <form action={likeBlog}>
            <input type="hidden" name="id" value={blog.id} />
            <button type="submit" className="button">
              Like ({blog.likes})
            </button>
          </form>
          {session?.user && (
            <form action={addToReadingList}>
              <input type="hidden" name="blogId" value={blog.id} />
              <button type="submit" className="button">
                Add to reading list
              </button>
            </form>
          )}
          {isOwner && (
            <>
              <form action={toggleImportant}>
                <input type="hidden" name="id" value={blog.id} />
                <button type="submit" className="button">
                  {blog.important ? 'Unmark important' : 'Mark important'}
                </button>
              </form>
              <form action={deleteBlog}>
                <input type="hidden" name="id" value={blog.id} />
                <button type="submit" className="button button-danger">
                  Delete blog
                </button>
              </form>
            </>
          )}
        </div>
      </article>
    </div>
  )
}
