import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import AnecdoteList from './AnecdoteList'
import { useAnecdoteStore, getInitialAnecdotes } from '../store'
import anecdoteService from '../services/anecdotes'

vi.mock('../services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

describe('AnecdoteList', () => {
  beforeEach(() => {
    useAnecdoteStore.setState({
      anecdotes: [],
      filter: '',
      notification: null,
    })
  })

  afterEach(() => {
    vi.clearAllTimers()
  })

  test('anecdotes are sorted by votes in descending order', () => {
    const votes = [3, 10, 1, 0, 7, 5]
    const anecdotes = getInitialAnecdotes().map((anecdote, index) => ({
      ...anecdote,
      votes: votes[index],
    }))
    useAnecdoteStore.setState({ anecdotes })

    render(<AnecdoteList />)

    const voteCounts = screen
      .getAllByText(/has \d+ votes/)
      .map((element) => Number(element.textContent.match(/(\d+)/)[1]))

    expect(voteCounts).toEqual([10, 7, 5, 3, 1, 0])
  })

  test('only anecdotes matching the filter are shown', () => {
    useAnecdoteStore.setState({
      anecdotes: getInitialAnecdotes(),
      filter: 'optimization',
    })

    render(<AnecdoteList />)

    expect(
      screen.getByText('Premature optimization is the root of all evil.')
    ).toBeInTheDocument()
    expect(
      screen.queryByText('If it hurts, do it more often')
    ).not.toBeInTheDocument()
  })

  test('voting increases the number of votes', async () => {
    const anecdotes = getInitialAnecdotes()
    const anecdote = anecdotes[0]
    const voted = { ...anecdote, votes: anecdote.votes + 1 }
    anecdoteService.update.mockResolvedValue(voted)
    useAnecdoteStore.setState({ anecdotes })

    render(<AnecdoteList />)

    const voteButtons = screen.getAllByText('vote')
    fireEvent.click(voteButtons[0])

    await screen.findByText(`has ${voted.votes} votes`)
    expect(anecdoteService.update).toHaveBeenCalledWith(anecdote.id, voted)
  })
})
