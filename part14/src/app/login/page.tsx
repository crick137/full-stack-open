import Link from 'next/link'
import { redirect } from 'next/navigation'
import { LoginForm } from '@/components/forms'
import { auth } from '@/lib/auth'

// Login page (exercise 11).
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string }>
}) {
  const session = await auth()
  if (session?.user) redirect('/my-page')

  const params = await searchParams

  return (
    <div>
      <h1>Log in</h1>
      {params.registered === '1' && (
        <p className="notification notification-success">Registration successful. Please log in.</p>
      )}
      <LoginForm />
      <p>
        No account yet? <Link href="/register">Register here</Link>.
      </p>
    </div>
  )
}
