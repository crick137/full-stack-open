import { create } from 'zustand'
import blogService from '../services/blogs'
import { useNotificationStore } from './useNotificationStore'
import { useUserStore } from './useUserStore'

export const useBlogStore = create((set, get) => ({
  blogs: [],
  fetchBlogs: async () => {
    const blogs = await blogService.getAll()
    set({ blogs })
  },
  addBlog: async (blogObject) => {
    const createdBlog = await blogService.create(blogObject)
    const user = useUserStore.getState().user
    const blogWithUser = user
      ? {
          ...createdBlog,
          user: { id: user.id, username: user.username, name: user.name },
        }
      : createdBlog
    set({ blogs: get().blogs.concat(blogWithUser) })
    useNotificationStore
      .getState()
      .notify(`a new blog ${createdBlog.title} by ${createdBlog.author} added`)
    return blogWithUser
  },
  likeBlog: async (blog) => {
    const updatedBlog = await blogService.update(blog.id, {
      ...blog,
      likes: blog.likes + 1,
      user: blog.user ? blog.user.id || blog.user : blog.user,
    })
    set({
      blogs: get().blogs.map((b) =>
        b.id === blog.id ? { ...updatedBlog, user: blog.user } : b
      ),
    })
  },
  removeBlog: async (blog) => {
    await blogService.remove(blog.id)
    set({ blogs: get().blogs.filter((b) => b.id !== blog.id) })
    useNotificationStore.getState().notify(`blog ${blog.title} removed`)
  },
  addComment: async (blog, comment) => {
    const updatedBlog = await blogService.addComment(blog.id, comment)
    set({
      blogs: get().blogs.map((b) => (b.id === blog.id ? updatedBlog : b)),
    })
    return updatedBlog
  },
}))

export default useBlogStore
