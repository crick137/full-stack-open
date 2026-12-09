import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ApiTokenForm } from '@/components/forms'
import { removeFromReadingList, setReadingListRead } from '@/lib/actions'
import { auth } from '@/lib/auth'
import { getBlogsByUser, getReadingList, getUserById } from '@/lib/db'

// My page (exercises 18-21): API token access, own blogs and a reading
// list with read/unread filtering and search.
export const dynamic = 'force-dynamic'

export default async function MyPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; q?: string }>
}) {
  const session = await auth()
  if (!session?.user) redirect('/login')

  const user = await getUserById(session.user.id)
  if (!user) redirect('/login')

  const params = await searchParams
  const filter = params.filter ?? 'all'
  const q = (params.q ?? '').trim().toLowerCase()
  const blogs = await getBlogsByUser(user.id)
  const readingList = await getReadingList(user.id)
  const filtered = readingList.filter((entry) => {
    if (filter === 'read' && !entry.read) return false
    if (filter === 'unread' && entry.read) return false
    if (
      q &&
      !entry.blog?.title.toLowerCase().includes(q) &&
      !entry.blog?.author.toLowerCase().includes(q)
    )
      return false
    return true
  })

  return (
    <div>
      <h1>My page</h1>
      <p className="blog-meta">
        {user.name} (@{user.username})
      </p>
      <ApiTokenForm hasToken={Boolean(user.apiTokenHash)} />
      <section>
        <h2>My blogs</h2>
        {blogs.length === 0 ? (
          <p className="empty">You have not added any blogs yet.</p>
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
      </section>
      <section>
        <h2>Reading list</h2>
        <form method="get" className="filter-bar">
          <label>
            Show{' '}
            <select name="filter" defaultValue={filter}>
              <option value="all">All</option>
              <option value="read">Read</option>
              <option value="unread">Unread</option>
            </select>
          </label>
          <label>
            Search{' '}
            <input type="text" name="q" defaultValue={params.q ?? ''} placeholder="Title or author" />
          </label>
          <button type="submit" className="button">
            Apply
          </button>
        </form>
        {filtered.length === 0 ? (
          <p className="empty">Nothing in the reading list matches.</p>
        ) : (
          <ul className="blog-list">
            {filtered.map(
              (entry) =>
                entry.blog && (
                  <li key={entry.id} className="card blog-item">
                    <Link href={`/blogs/${entry.blog.id}`}>
                      <h3>{entry.blog.title}</h3>
                    </Link>
                    <p className="blog-meta">
                      by {entry.blog.author} · {entry.read ? 'Read' : 'Not read yet'}
                    </p>
                    <div className="actions-row">
                      <form action={setReadingListRead}>
                        <input type="hidden" name="id" value={entry.id} />
                        <input type="hidden" name="read" value={entry.read ? 'false' : 'true'} />
                        <button type="submit" className="button">
                          {entry.read ? 'Mark as unread' : 'Mark as read'}
                        </button>
                      </form>
                      <form action={removeFromReadingList}>
                        <input type="hidden" name="id" value={entry.id} />
                        <button type="submit" className="button button-danger">
                          Remove
                        </button>
                      </form>
                    </div>
                  </li>
                ),
            )}
          </ul>
        )}
      </section>
    </div>
  )
}
