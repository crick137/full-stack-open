import Link from 'next/link'
import { getBlogsByUser, listUsers } from '@/lib/db'

// Users list (exercise 9).
export const dynamic = 'force-dynamic'

export default async function UsersPage() {
  const users = await listUsers()
  const counts = await Promise.all(
    users.map(async (user) => ({
      id: user.id,
      count: (await getBlogsByUser(user.id)).length,
    })),
  )
  const countById = new Map(counts.map((entry) => [entry.id, entry.count]))

  return (
    <div>
      <h1>Users</h1>
      {users.length === 0 ? (
        <p className="empty">No users yet.</p>
      ) : (
        <ul className="blog-list">
          {users.map((user) => (
            <li key={user.id} className="card blog-item">
              <Link href={`/users/${user.id}`}>
                <h3>{user.name}</h3>
              </Link>
              <p className="blog-meta">
                @{user.username} · {countById.get(user.id) ?? 0} blogs created
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
