import Link from 'next/link'
import { BlogForm } from '@/components/forms'
import { auth } from '@/lib/auth'
import { listBlogs } from '@/lib/db'

// Blog list (exercise 1) with the important-only filter (exercise 6)
// and the blog creation form for logged-in users (exercise 5).
export const dynamic = 'force-dynamic'

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ important?: string }>
}) {
  const params = await searchParams
  const importantOnly = params.important === 'true'
  const blogs = await listBlogs(importantOnly)
  const session = await auth()

  return (
    <div>
      <h1>Blogs</h1>
      <div className="filter-bar">
        <Link href="/blogs" className={!importantOnly ? 'active' : undefined}>
          All blogs
        </Link>
        <span aria-hidden="true">·</span>
        <Link href="/blogs?important=true" className={importantOnly ? 'active' : undefined}>
          Important only
        </Link>
      </div>
      {blogs.length === 0 ? (
        <p className="empty">{importantOnly ? 'No important blogs yet.' : 'No blogs yet.'}</p>
      ) : (
        <ul className="blog-list">
          {blogs.map((blog) => (
            <li key={blog.id} className="card blog-item">
              <Link href={`/blogs/${blog.id}`}>
                <h3>{blog.title}</h3>
              </Link>
              <p className="blog-meta">
                by {blog.author} · {blog.likes} likes · added by {blog.username ?? 'unknown'}
                {blog.important && <span className="badge">Important</span>}
              </p>
            </li>
          ))}
        </ul>
      )}
      {session?.user ? (
        <BlogForm />
      ) : (
        <p>
          <Link href="/login">Log in</Link> to create a new blog.
        </p>
      )}
    </div>
  )
}
