import { useEffect, useState } from 'react'
import anecdoteService from '../services/anecdotes'

export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState([])

  useEffect(() => {
    anecdoteService.getAll().then((initialAnecdotes) => {
      setAnecdotes(initialAnecdotes)
    })
  }, [])

  const addAnecdote = async (newAnecdote) => {
    const createdAnecdote = await anecdoteService.createNew(newAnecdote)
    setAnecdotes(anecdotes.concat(createdAnecdote))
    return createdAnecdote
  }

  const deleteAnecdote = async (id) => {
    await anecdoteService.remove(id)
    setAnecdotes(anecdotes.filter((anecdote) => anecdote.id !== id))
  }

  return {
    anecdotes,
    addAnecdote,
    deleteAnecdote,
  }
}

export default useAnecdotes
