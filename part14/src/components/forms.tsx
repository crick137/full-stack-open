'use client'

import { useActionState, useEffect, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { createBlog, generateToken, loginUser, registerUser, type ActionState } from '@/lib/actions'
import { useNotification } from '@/lib/notifications'

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus()
  return (
    <button type="submit" className="button button-primary" disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  )
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="field-error">{message}</p>
}

// Blog creation form (exercises 5, 13, 14). The inputs are controlled, so
// the entered values stay visible when the server returns a validation
// error instead of being wiped out.
export function BlogForm() {
  const [state, formAction] = useActionState(createBlog, undefined)
  const { notify } = useNotification()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [important, setImportant] = useState(false)

  useEffect(() => {
    if (state?.error) notify(state.error, 'error')
  }, [state, notify])

  return (
    <form action={formAction} className="form card">
      <h2>Create a new blog</h2>
      {state?.error && <p className="form-error">{state.error}</p>}
      <label>
        Title
        <input name="title" value={title} onChange={(event) => setTitle(event.target.value)} required />
      </label>
      <FieldError message={state?.fieldErrors?.title} />
      <label>
        Author
        <input name="author" value={author} onChange={(event) => setAuthor(event.target.value)} required />
      </label>
      <FieldError message={state?.fieldErrors?.author} />
      <label>
        URL
        <input name="url" type="text" inputMode="url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://example.com" required />
      </label>
      <FieldError message={state?.fieldErrors?.url} />
      <label className="checkbox">
        <input type="checkbox" name="important" checked={important} onChange={(event) => setImportant(event.target.checked)} />
        Important blog
      </label>
      <SubmitButton label="Create blog" pendingLabel="Creating..." />
    </form>
  )
}

// Login form (exercise 11).
export function LoginForm() {
  const [state, formAction] = useActionState(loginUser, undefined)
  const { notify } = useNotification()

  useEffect(() => {
    if (state?.error) notify(state.error, 'error')
  }, [state, notify])

  return (
    <form action={formAction} className="form card">
      <h2>Log in</h2>
      {state?.error && <p className="form-error">{state.error}</p>}
      <label>
        Username
        <input name="username" autoComplete="username" required />
      </label>
      <FieldError message={state?.fieldErrors?.username} />
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <FieldError message={state?.fieldErrors?.password} />
      <SubmitButton label="Log in" pendingLabel="Logging in..." />
    </form>
  )
}

// Registration form (exercises 12, 15).
export function RegisterForm() {
  const [state, formAction] = useActionState(registerUser, undefined)
  const { notify } = useNotification()

  useEffect(() => {
    if (state?.error) notify(state.error, 'error')
  }, [state, notify])

  return (
    <form action={formAction} className="form card">
      <h2>Register</h2>
      {state?.error && <p className="form-error">{state.error}</p>}
      <label>
        Username
        <input name="username" autoComplete="username" required />
      </label>
      <FieldError message={state?.fieldErrors?.username} />
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <FieldError message={state?.fieldErrors?.name} />
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required />
      </label>
      <FieldError message={state?.fieldErrors?.password} />
      <SubmitButton label="Register" pendingLabel="Registering..." />
    </form>
  )
}

// API token generation (exercises 18-19). The raw token is shown once.
export function ApiTokenForm({ hasToken }: { hasToken: boolean }) {
  const [state, formAction] = useActionState(generateToken, undefined)
  const { notify } = useNotification()

  useEffect(() => {
    if (state?.message) notify(state.message, 'success')
  }, [state, notify])

  return (
    <div className="card">
      <h2>API token</h2>
      <p>
        {hasToken
          ? 'You already have an API token. Generating a new one replaces it.'
          : 'You do not have an API token yet.'}
      </p>
      <form action={formAction}>
        <SubmitButton label={hasToken ? 'Generate new token' : 'Generate API token'} pendingLabel="Generating..." />
      </form>
      {state?.token && (
        <div>
          <p>Your API token (shown once only -- copy it now):</p>
          <code className="token">{state.token}</code>
          <p>
            Use it as: <code>Authorization: Bearer &lt;token&gt;</code>
          </p>
        </div>
      )}
    </div>
  )
}

export type { ActionState }
