import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getBlogsByUser, getReadingList, getUserById } from '@/lib/db'

// User page (exercise 10): the user's blogs and reading list.
export const dynamic = 'force-dynamic'

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const user = await getUserById(id)
  if (!user) notFound()

  const blogs = await getBlogsByUser(id)
  const readingList = await getReadingList(id)

  return (
    <div>
      <h1>{user.name}</h1>
      <p className="blog-meta">@{user.username}</p>
      <h2>Blogs added</h2>
      {blogs.length === 0 ? (
        <p className="empty">No blogs added yet.</p>
      ) : (
        <ul className="blog-list">
          {blogs.map((blog) => (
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
      <h2>Reading list</h2>
      {readingList.length === 0 ? (
        <p className="empty">Nothing in the reading list yet.</p>
      ) : (
        <ul className="blog-list">
          {readingList.map(
            (entry) =>
              entry.blog && (
                <li key={entry.id} className="card blog-item">
                  <Link href={`/blogs/${entry.blog.id}`}>
                    <h3>{entry.blog.title}</h3>
                  </Link>
                  <p className="blog-meta">
                    by {entry.blog.author} · {entry.read ? 'Read' : 'Not read yet'}
                  </p>
                </li>
              ),
          )}
        </ul>
      )}
    </div>
  )
}
