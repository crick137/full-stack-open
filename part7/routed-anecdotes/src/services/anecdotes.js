const baseUrl = 'http://localhost:3001/anecdotes'

const getAll = async () => {
  const response = await fetch(baseUrl)
  return response.json()
}

const createNew = async (newAnecdote) => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newAnecdote),
  })
  return response.json()
}

const remove = async (id) => {
  await fetch(`${baseUrl}/${id}`, {
    method: 'DELETE',
  })
}

export default { getAll, createNew, remove }
