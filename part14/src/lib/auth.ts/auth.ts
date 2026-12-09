import { createHash, randomBytes } from 'node:crypto'
import bcrypt from 'bcryptjs'
import NextAuth, { type DefaultSession } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { getUserByUsername } from './db'
import { loginSchema } from './validation'

// NextAuth.js (Auth.js v5) credentials authentication (exercises 11-12).

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      username: string
    } & DefaultSession['user']
  }
  interface User {
    username?: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string
    username?: string
  }
}

// Personal API tokens (exercises 18-19): a random token is generated for
// the user, only its SHA-256 hash is stored in the database, and the raw
// token is shown to the user exactly once, when it is generated.
export function generateApiToken(): string {
  return randomBytes(32).toString('hex')
}

export function hashApiToken(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  pages: {
    signIn: '/login',
  },
  providers: [
    Credentials({
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      authorize: async (credentials) => {
        const parsed = loginSchema.safeParse(credentials)
        if (!parsed.success) return null
        const user = await getUserByUsername(parsed.data.username)
        if (!user) return null
        const passwordOk = await bcrypt.compare(parsed.data.password, user.passwordHash)
        if (!passwordOk) return null
        return { id: user.id, name: user.name, username: user.username }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.username = user.username
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id ?? ''
        session.user.username = token.username ?? ''
      }
      return session
    },
  },
})
