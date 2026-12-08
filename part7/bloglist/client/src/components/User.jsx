import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import usersService from '../services/users'

const User = () => {
  const { id } = useParams()
  const [users, setUsers] = useState([])

  useEffect(() => {
    usersService.getAll().then((fetchedUsers) => {
      setUsers(fetchedUsers)
    })
  }, [])

  const user = users.find((u) => u.id === id)

  if (!user) {
    return (
      <div>
        <h2>User not found</h2>
      </div>
    )
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <h3>added blogs</h3>
      <ul>
        {user.blogs.map((blog) => (
          <li key={blog.id}>{blog.title}</li>
        ))}
      </ul>
    </div>
  )
}

export default User
