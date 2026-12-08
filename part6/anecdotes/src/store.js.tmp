import { create } from 'zustand'
import anecdoteService from './services/anecdotes'

let notificationTimeoutId

const setNotificationWithTimeout = (set, message) => {
  clearTimeout(notificationTimeoutId)
  set({ notification: message })
  notificationTimeoutId = setTimeout(() => {
    set({ notification: null })
  }, 5000)
}

export const getInitialAnecdotes = () => [
  {
    content: 'If it hurts, do it more often',
    id: '47145',
    votes: 0,
  },
  {
    content: 'Adding manpower to a late software project makes it later!',
    id: '21149',
    votes: 0,
  },
  {
    content:
      'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    id: '69581',
    votes: 0,
  },
  {
    content:
      'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    id: '36975',
    votes: 0,
  },
  {
    content: 'Premature optimization is the root of all evil.',
    id: '25170',
    votes: 0,
  },
  {
    content:
      'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    id: '98312',
    votes: 0,
  },
]

export const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: '',
  notification: null,

  setFilter: (filter) => set({ filter }),

  setNotification: (message) => setNotificationWithTimeout(set, message),

  initialize: async () => {
    const anecdotes = await anecdoteService.getAll()
    set({ anecdotes })
  },

  create: async (content) => {
    const newAnecdote = await anecdoteService.createNew(content)
    set((state) => ({ anecdotes: state.anecdotes.concat(newAnecdote) }))
    get().setNotification(`you created '${content}'`)
  },

  vote: async (id) => {
    const anecdote = get().anecdotes.find((a) => a.id === id)
    const voted = { ...anecdote, votes: anecdote.votes + 1 }
    const updated = await anecdoteService.update(id, voted)
    set((state) => ({
      anecdotes: state.anecdotes.map((a) => (a.id === id ? updated : a)),
    }))
    get().setNotification(`you voted '${updated.content}'`)
  },

  remove: async (id) => {
    const anecdote = get().anecdotes.find((a) => a.id === id)
    await anecdoteService.remove(id)
    set((state) => ({
      anecdotes: state.anecdotes.filter((a) => a.id !== id),
    }))
    get().setNotification(`you deleted '${anecdote.content}'`)
  },
}))

export default useAnecdoteStore
