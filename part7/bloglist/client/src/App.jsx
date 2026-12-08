import { useEffect } from 'react'
import {
  Link,
  Navigate,
  Route,
  Routes,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { AppBar, Button, Container, Toolbar, Typography } from '@mui/material'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Users from './components/Users'
import User from './components/User'
import NotFound from './components/NotFound'
import ErrorBoundary from './components/ErrorBoundary'
import { useBlogStore } from './stores/useBlogStore'
import { useUserStore } from './stores/useUserStore'
import { useNotificationStore } from './stores/useNotificationStore'

const Notification = () => {
  const notification = useNotificationStore((state) => state.notification)
  if (!notification.message) {
    return null
  }
  return <div className={notification.type}>{notification.message}</div>
}

const Navigation = ({ user, handleLogout }) => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/">
          blogs
        </Button>
        <Button color="inherit" component={Link} to="/users">
          users
        </Button>
        {user && (
          <Button color="inherit" component={Link} to="/create">
            new blog
          </Button>
        )}
        {user ? (
          <span style={{ marginLeft: 'auto' }}>
            <Typography component="span" sx={{ marginRight: 2 }}>
              {user.name} logged in
            </Typography>
            <Button color="inherit" onClick={handleLogout}>
              logout
            </Button>
          </span>
        ) : (
          <Button
            color="inherit"
            component={Link}
            to="/login"
            sx={{ marginLeft: 'auto' }}
          >
            login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  )
}

const BlogList = () => {
  const blogs = useBlogStore((state) => state.blogs)
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)
  return (
    <div className="blog-list">
      <Typography variant="h4" component="h2">
        blogs
      </Typography>
      {sortedBlogs.map((blog) => (
        <div className="blog" key={blog.id}>
          <Link to={`/blogs/${blog.id}`}>
            {blog.title} {blog.author}
          </Link>
        </div>
      ))}
    </div>
  )
}

const BlogView = () => {
  const { id } = useParams()
  const blogs = useBlogStore((state) => state.blogs)
  const likeBlog = useBlogStore((state) => state.likeBlog)
  const removeBlog = useBlogStore((state) => state.removeBlog)
  const user = useUserStore((state) => state.user)
  const blog = blogs.find((b) => b.id === id)

  if (!blog) {
    return <NotFound />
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

const CreateBlogView = () => {
  const addBlog = useBlogStore((state) => state.addBlog)
  const notify = useNotificationStore((state) => state.notify)
  const navigate = useNavigate()

  const handleAddBlog = async (blogObject) => {
    try {
      await addBlog(blogObject)
      navigate('/')
    } catch {
      notify('failed to add blog', 'error')
    }
  }

  return (
    <div>
      <Typography variant="h4" component="h2">
        create new
      </Typography>
      <BlogForm createBlog={handleAddBlog} />
    </div>
  )
}

const App = () => {
  const fetchBlogs = useBlogStore((state) => state.fetchBlogs)
  const initializeUser = useUserStore((state) => state.initializeUser)
  const user = useUserStore((state) => state.user)
  const login = useUserStore((state) => state.login)
  const logout = useUserStore((state) => state.logout)
  const notify = useNotificationStore((state) => state.notify)
  const navigate = useNavigate()

  useEffect(() => {
    fetchBlogs()
  }, [fetchBlogs])

  useEffect(() => {
    initializeUser()
  }, [initializeUser])

  const handleLogin = async (username, password) => {
    try {
      await login(username, password)
      navigate('/')
    } catch {
      notify('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <Container>
      <Navigation user={user} handleLogout={handleLogout} />
      <Notification />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
          <Route
            path="/login"
            element={
              user ? (
                <Navigate replace to="/" />
              ) : (
                <LoginForm handleLogin={handleLogin} />
              )
            }
          />
          <Route
            path="/create"
            element={
              user ? <CreateBlogView /> : <Navigate replace to="/login" />
            }
          />
          <Route path="/blogs/:id" element={<BlogView />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Container>
  )
}

export default App
