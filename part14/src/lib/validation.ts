import { z } from 'zod'

// Zod validation schemas (exercises 13 and 15). The same schemas are used
// by the Server Actions and by the API routes, so the rules cannot drift.

const urlWithScheme = z
  .string()
  .trim()
  .min(1, 'URL is required')
  .transform((value) => (/^https?:\/\//i.test(value) ? value : `https://${value}`))
  .refine(
    (value) => {
      try {
        new URL(value)
        return true
      } catch {
        return false
      }
    },
    { message: 'URL must be a valid web address' },
  )

export const blogSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200, 'Title is too long'),
  author: z.string().trim().min(1, 'Author is required').max(100, 'Author is too long'),
  url: urlWithScheme,
  likes: z.coerce.number().int('Likes must be a whole number').min(0, 'Likes cannot be negative').default(0),
  important: z.boolean().default(false),
})

export type BlogInput = z.infer<typeof blogSchema>

export const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username is too long')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username may only contain letters, numbers and underscores'),
  name: z.string().trim().min(1, 'Name is required').max(100, 'Name is too long'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export type RegisterInput = z.infer<typeof registerSchema>

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
})

export type LoginInput = z.infer<typeof loginSchema>

/** Formats the first Zod issue per field for display in forms. */
export function formatIssues(error: z.ZodError): Record<string, string> {
  const issues: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = issue.path.join('.') || 'form'
    issues[key] ??= issue.message
  }
  return issues
}
