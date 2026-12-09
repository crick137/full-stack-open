import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { logout } from '@/lib/actions'
import { auth } from '@/lib/auth'
import { NotificationProvider } from '@/lib/notifications'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bloglist — Full Stack Open Part 14',
  description: 'A Next.js blog application built for Full Stack Open Part 14.',
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const session = await auth()

  return (
    <html lang="en">
      <body>
        <NotificationProvider>
          <header className="site-header">
            <nav className="nav">
              <Link href="/" className="nav-brand">
                Bloglist
              </Link>
              <Link href="/blogs">Blogs</Link>
              <Link href="/users">Users</Link>
              {session?.user ? (
                <>
                  <Link href="/my-page">My page</Link>
                  <span className="nav-user">{session.user.name} logged in</span>
                  <form action={logout}>
                    <button type="submit" className="button button-link">
                      Log out
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link href="/login">Log in</Link>
                  <Link href="/register">Register</Link>
                </>
              )}
            </nav>
          </header>
          <main className="container">{children}</main>
          <footer className="site-footer">
            <p>Full Stack Open Part 14 — Bloglist. Built with Next.js, Drizzle ORM and NextAuth.js.</p>
          </footer>
        </NotificationProvider>
      </body>
    </html>
  )
}
