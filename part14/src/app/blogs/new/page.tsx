import { redirect } from 'next/navigation'
import { BlogForm } from '@/components/forms'
import { auth } from '@/lib/auth'

// Dedicated new-blog page (exercise 2). The same form also appears on
// the blog list page; this page is for users who navigate here directly.
export default async function NewBlogPage() {
  const session = await auth()
  if (!session?.user) redirect('/login')

  return (
    <div>
      <h1>New blog</h1>
      <BlogForm />
    </div>
  )
}
