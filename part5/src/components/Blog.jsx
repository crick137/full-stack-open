import { useState } from 'react'
import { Button } from '@mui/material'

const Blog = ({ blog, user, likeBlog, removeBlog, expandedByDefault = false }) => {
  const [visible, setVisible] = useState(expandedByDefault)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5,
  }

  const blogUser = blog.user
  const userName =
    blogUser && typeof blogUser === 'object' ? blogUser.name : ''
  const isCreator =
    user &&
    blogUser &&
    ((typeof blogUser === 'object' &&
      (blogUser.username === user.username || blogUser.id === user.id)) ||
      blogUser === user.id)

  return (
    <div style={blogStyle} className="blog">
      <div>
        {blog.title} {blog.author}
        {!visible && (
          <Button variant="outlined" size="small" onClick={() => setVisible(true)}>
            view
          </Button>
        )}
        {visible && (
          <Button variant="outlined" size="small" onClick={() => setVisible(false)}>
            hide
          </Button>
        )}
      </div>
      {visible && (
        <div className="blogDetails">
          <div>{blog.url}</div>
          <div>
            likes {blog.likes}
            {user && (
              <Button variant="outlined" size="small" onClick={() => likeBlog(blog)}>
                like
              </Button>
            )}
          </div>
          <div>{userName}</div>
          {isCreator && (
            <Button variant="outlined" size="small" onClick={() => removeBlog(blog)}>
              remove
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

export default Blog
