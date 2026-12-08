import { useState } from 'react'
import { Button, TextField } from '@mui/material'
import { useField } from '../hooks'
import { useBlogStore } from '../stores/useBlogStore'

const Blog = ({
  blog,
  user,
  likeBlog,
  removeBlog,
  expandedByDefault = false,
}) => {
  const [visible, setVisible] = useState(expandedByDefault)
  const { addComment } = useBlogStore()
  const { reset: resetComment, ...comment } = useField('text')

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  const blogUser = blog.user
  const isCreator =
    blogUser &&
    (typeof blogUser === 'object' ? blogUser.id : blogUser) === user?.id

  const handleAddComment = (event) => {
    event.preventDefault()
    if (comment.value.trim()) {
      addComment(blog, comment.value)
      resetComment()
    }
  }

  const blogDetails = (
    <div>
      <div>{blog.url}</div>
      <div>
        likes {blog.likes}{' '}
        {user && <button onClick={() => likeBlog(blog)}>like</button>}
      </div>
      <div>added by {blog.user.name}</div>
      {isCreator && <button onClick={() => removeBlog(blog)}>remove</button>}
      <div className="comments">
        <h3>comments</h3>
        <ul>
          {(blog.comments || []).map((commentText, index) => (
            <li key={index}>{commentText}</li>
          ))}
        </ul>
        <form onSubmit={handleAddComment}>
          <TextField label="comment" {...comment} />
          <Button type="submit" variant="outlined">
            add comment
          </Button>
        </form>
      </div>
    </div>
  )

  return (
    <div className="blog">
      <div>
        {blog.title} {blog.author}{' '}
        <button onClick={toggleVisibility}>{visible ? 'hide' : 'view'}</button>
      </div>
      {visible && blogDetails}
    </div>
  )
}

export default Blog
