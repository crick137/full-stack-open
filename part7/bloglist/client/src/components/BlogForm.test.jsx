import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, expect, vi } from 'vitest'
import BlogForm from './BlogForm'

describe('BlogForm component', () => {
  test('5.16 calls the event handler with the right details when a new blog is created', async () => {
    const createBlog = vi.fn()
    const user = userEvent.setup()

    render(<BlogForm createBlog={createBlog} />)

    await user.type(
      screen.getByRole('textbox', { name: 'title' }),
      'A new blog title'
    )
    await user.type(
      screen.getByRole('textbox', { name: 'author' }),
      'A new author'
    )
    await user.type(
      screen.getByRole('textbox', { name: 'url' }),
      'http://example.com/new-blog'
    )

    await user.click(screen.getByRole('button', { name: 'create' }))

    expect(createBlog.mock.calls).toHaveLength(1)
    expect(createBlog.mock.calls[0][0]).toEqual({
      title: 'A new blog title',
      author: 'A new author',
      url: 'http://example.com/new-blog',
    })
  })
})
