import { useMatch } from 'react-router'
import { useAnecdotes } from '../hooks'

const Anecdote = () => {
  const match = useMatch('/anecdotes/:id')
  const { anecdotes } = useAnecdotes()
  const anecdote = match
    ? anecdotes.find((a) => String(a.id) === match.params.id)
    : null

  if (!anecdote) {
    return (
      <div>
        <h2>Anecdote not found</h2>
      </div>
    )
  }

  return (
    <div>
      <h2>
        {anecdote.content} by {anecdote.author}
      </h2>
      <div>has {anecdote.votes} votes</div>
      <div>
        for more info see <a href={anecdote.info}>{anecdote.info}</a>
      </div>
    </div>
  )
}

export default Anecdote
