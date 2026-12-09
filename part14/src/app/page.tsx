import Link from 'next/link'
import { listBlogs } from '@/lib/db'
import { renderHomeMarkdown } from '@/lib/markdown'

// Static homepage from Markdown (exercise 22). The Markdown text comes
// from content/home.md; the latest blogs below it are loaded dynamically.
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const html = await renderHomeMarkdown()
  const blogs = await listBlogs()
  const latest = blogs.slice(0, 5)

  return (
    <div>
      <article className="markdown-content" dangerouslySetInnerHTML={{ __html: html }} />
      <section>
        <h2>Latest blogs</h2>
        {latest.length === 0 ? (
          <p className="empty">
            No blogs yet. <Link href="/blogs">Browse blogs</Link> or <Link href="/login">log in</Link> to create one.
          </p>
        ) : (
          <ul className="blog-list">
            {latest.map((blog) => (
              <li key={blog.id} className="card blog-item">
                <Link href={`/blogs/${blog.id}`}>
                  <h3>{blog.title}</h3>
                </Link>
                <p className="blog-meta">
                  by {blog.author} · {blog.likes} likes
                  {blog.important && <span className="badge">Important</span>}
                </p>
              </li>
            ))}
          </ul>
        )}
        <Link href="/blogs" className="button">
          See all blogs
        </Link>
      </section>
    </div>
  )
}
