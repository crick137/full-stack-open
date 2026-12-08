import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, test, expect, vi, beforeEach } from 'vitest'
import Blog from './Blog'

describe('Blog component', () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'Test Author',
    url: 'http://example.com/testing',
    likes: 5,
    user: { username: 'mluukkai', name: 'Matti Luukkainen', id: '12345' },
  }
  const creatorUser = {
    username: 'mluukkai',
    name: 'Matti Luukkainen',
    id: '12345',
  }
  const otherUser = { username: 'other', name: 'Other User', id: '67890' }
  let likeBlog

  beforeEach(() => {
    likeBlog = vi.fn()
  })

  test('5.13 renders title and author, but not url or likes by default', () => {
    render(
      <Blog
        blog={blog}
        user={creatorUser}
        likeBlog={likeBlog}
        removeBlog={vi.fn()}
      />
    )
    expect(screen.getByText(blog.title, { exact: false })).toBeInTheDocument()
    expect(screen.getByText(blog.author, { exact: false })).toBeInTheDocument()
    expect(screen.queryByText(blog.url)).not.toBeInTheDocument()
    expect(screen.queryByText(/likes 5/)).not.toBeInTheDocument()
  })

  test('5.14 shows url and likes when the view button is clicked', async () => {
    const user = userEvent.setup()
    render(
      <Blog
        blog={blog}
        user={creatorUser}
        likeBlog={likeBlog}
        removeBlog={vi.fn()}
      />
    )
    await user.click(screen.getByRole('button', { name: 'view' }))
    expect(screen.getByText(blog.url)).toBeInTheDocument()
    expect(screen.getByText(/likes 5/)).toBeInTheDocument()
  })

  test('5.15 calls the like handler twice when the like button is clicked twice', async () => {
    const user = userEvent.setup()
    render(
      <Blog
        blog={blog}
        user={creatorUser}
        likeBlog={likeBlog}
        removeBlog={vi.fn()}
      />
    )
    await user.click(screen.getByRole('button', { name: 'view' }))
    await user.click(screen.getByRole('button', { name: 'like' }))
    await user.click(screen.getByRole('button', { name: 'like' }))
    expect(likeBlog.mock.calls).toHaveLength(2)
  })

  test('5.27 a user who is not logged in sees the information and likes, but no like or remove button', async () => {
    const user = userEvent.setup()
    render(
      <Blog blog={blog} user={null} likeBlog={likeBlog} removeBlog={vi.fn()} />
    )
    await user.click(screen.getByRole('button', { name: 'view' }))
    expect(screen.getByText(blog.url)).toBeInTheDocument()
    expect(screen.getByText(/likes 5/)).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'like' })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'remove' })
    ).not.toBeInTheDocument()
  })

  test('5.27 a logged-in user who is not the creator sees only the like button', async () => {
    const user = userEvent.setup()
    render(
      <Blog
        blog={blog}
        user={otherUser}
        likeBlog={likeBlog}
        removeBlog={vi.fn()}
      />
    )
    await user.click(screen.getByRole('button', { name: 'view' }))
    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'remove' })
    ).not.toBeInTheDocument()
  })

  test('5.27 a logged-in creator sees the like and the remove button', async () => {
    const user = userEvent.setup()
    render(
      <Blog
        blog={blog}
        user={creatorUser}
        likeBlog={likeBlog}
        removeBlog={vi.fn()}
      />
    )
    await user.click(screen.getByRole('button', { name: 'view' }))
    expect(screen.getByRole('button', { name: 'like' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'remove' })).toBeInTheDocument()
  })
})
