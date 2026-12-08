import { Button, TextField } from '@mui/material'
import { useField } from '../hooks'

const LoginForm = ({ handleLogin }) => {
  const { reset: resetUsername, ...username } = useField('text')
  const { reset: resetPassword, ...password } = useField('password')

  const handleSubmit = (event) => {
    event.preventDefault()
    handleLogin(username.value, password.value)
    resetUsername()
    resetPassword()
  }

  return (
    <div>
      <h2>Log in to application</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <TextField label="username" {...username} />
        </div>
        <div>
          <TextField label="password" {...password} />
        </div>
        <Button type="submit" variant="contained" color="primary">
          login
        </Button>
      </form>
    </div>
  )
}

export default LoginForm
