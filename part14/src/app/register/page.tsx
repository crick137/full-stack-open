import Link from 'next/link'
import { redirect } from 'next/navigation'
import { RegisterForm } from '@/components/forms'
import { auth } from '@/lib/auth'

// Registration page (exercise 12).
export default async function RegisterPage() {
  const session = await auth()
  if (session?.user) redirect('/my-page')

  return (
    <div>
      <h1>Register</h1>
      <RegisterForm />
      <p>
        Already have an account? <Link href="/login">Log in here</Link>.
      </p>
    </div>
  )
}
