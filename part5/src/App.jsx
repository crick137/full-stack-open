import { useState, useEffect, useRef } from 'react'
import {
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { AppBar, Toolbar, Button, Container, Typography } from '@mui/material'
import blogService from './services/blogs'
import loginService from './services/login'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Togglable from './components/Togglable'

const Notification = ({ notification }) => {
  if (!notification) {
    return null
  }
  return <div className={notification.type}>{notification.message}</div>
}

const Navigation = ({ user, handleLogout }) => (
  <AppBar position="static">
    <Toolbar>
      <Button color="inherit" component={Link} to="/">
        blogs
      </Button>
      {user && (
        <Button color="inherit" component={Link} to="/create">
          create new
        </Button>
      )}
      {user ? (
        <>
          <Typography sx={{ flexGrow: 1 }}>{user.name} logged in</Typography>
          <Button color="inherit" onClick={handleLogout}>
            logout
          </Button>
        </>
      ) : (
        <Button color="inherit" component={Link} to="/login">
          login
        </Button>
      )}
    </Toolbar>
  </AppBar>
)

const BlogList = ({ blogs }) => {
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)
  return (
    <div>
      <Typography variant="h4" component="h2">
        blogs
      </Typography>
      {sortedBlogs.map((blog) => (
        <div key={blog.id} className="blog">
          <Link to={`/blogs/${blog.id}`}>
            {blog.title} {blog.author}
          </Link>
        </div>
      ))}
    </div>
  )
}

const BlogView = ({ blogs, user, likeBlog, removeBlog }) => {
  const { id } = useParams()
  const blog = blogs.find((b) => b.id === id)
  if (!blog) {
    return <div>blog not found</div>
  }
  return (
    <div>
      <Typography variant="h4" component="h2">
        blog
      </Typography>
      <Blog
        blog={blog}
        user={user}
        likeBlog={likeBlog}
        removeBlog={removeBlog}
        expandedByDefault
      />
    </div>
  )
}

const CreateBlogView = ({ addBlog }) => (
  <div>
    <Typography variant="h4" component="h2">
      create new
    </Typography>
    <BlogForm createBlog={addBlog} />
  </div>
)

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const blogFormRef = useRef()
  const navigate = useNavigate()

  useEffect(() => {
    blogService.getAll().then((initialBlogs) => setBlogs(initialBlogs))
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const loggedUser = JSON.parse(loggedUserJSON)
      setUser(loggedUser)
      blogService.setToken(loggedUser.token)
    }
  }, [])

  const notify = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const handleLogin = async (username, password) => {
    try {
      const loggedUser = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(loggedUser))
      blogService.setToken(loggedUser.token)
      setUser(loggedUser)
      navigate('/')
    } catch {
      notify('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
    blogService.setToken(null)
    navigate('/')
  }

  const addBlog = async (blogObject) => {
    try {
      const returnedBlog = await blogService.create(blogObject)
      // Exercise 5.9: the backend returns the user as an id only, so
      // keep the logged-in user object for the new blog in the state.
      const blogWithUser = {
        ...returnedBlog,
        user: user
          ? { username: user.username, name: user.name, id: user.id }
          : returnedBlog.user,
      }
      setBlogs(blogs.concat(blogWithUser))
      if (blogFormRef.current) {
        blogFormRef.current.toggleVisibility()
      }
      notify(`a new blog ${blogObject.title} by ${blogObject.author} added`)
      navigate('/')
    } catch {
      notify('failed to add blog', 'error')
    }
  }

  const likeBlog = async (blog) => {
    const updatedBlog = {
      ...blog,
      likes: blog.likes + 1,
      user: blog.user.id || blog.user,
    }
    const returnedBlog = await blogService.update(blog.id, updatedBlog)
    // The backend PUT response does not populate the user, so keep the
    // user object that was already in the state (exercise 5.9).
    const blogWithUser = { ...returnedBlog, user: blog.user }
    setBlogs(blogs.map((b) => (b.id === blog.id ? blogWithUser : b)))
  }

  const removeBlog = async (blog) => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
      await blogService.remove(blog.id)
      setBlogs(blogs.filter((b) => b.id !== blog.id))
      notify(`blog ${blog.title} removed`)
      navigate('/')
    }
  }

  return (
    <Container>
      <Navigation user={user} handleLogout={handleLogout} />
      <Notification notification={notification} />
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <BlogList blogs={blogs} />
              {user && (
                <Togglable buttonLabel="create new blog" ref={blogFormRef}>
                  <BlogForm createBlog={addBlog} />
                </Togglable>
              )}
            </div>
          }
        />
        <Route
          path="/login"
          element={
            user ? <Navigate replace to="/" /> : <LoginForm handleLogin={handleLogin} />
          }
        />
        <Route
          path="/create"
          element={
            user ? (
              <CreateBlogView addBlog={addBlog} />
            ) : (
              <Navigate replace to="/login" />
            )
          }
        />
        <Route
          path="/blogs/:id"
          element={
            <BlogView
              blogs={blogs}
              user={user}
              likeBlog={likeBlog}
              removeBlog={removeBlog}
            />
          }
        />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </Container>
  )
}

export default App
