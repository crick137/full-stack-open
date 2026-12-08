import { describe, test, expect, beforeEach, vi } from 'vitest'
import { useAnecdoteStore, getInitialAnecdotes } from './store'
import anecdoteService from './services/anecdotes'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

describe('anecdote store', () => {
  beforeEach(() => {
    useAnecdoteStore.setState({
      anecdotes: [],
      filter: '',
      notification: null,
    })
  })

  test('state can be initialized with anecdotes from the backend', async () => {
    const backendAnecdotes = getInitialAnecdotes()
    anecdoteService.getAll.mockResolvedValue(backendAnecdotes)

    await useAnecdoteStore.getState().initialize()

    expect(useAnecdoteStore.getState().anecdotes).toEqual(backendAnecdotes)
  })
})
