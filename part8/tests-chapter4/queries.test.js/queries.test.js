const { describe, test, before, after, beforeEach } = require('node:test')
const assert = require('node:assert')
const {
  setupDatabase,
  teardownDatabase,
  seedDatabase,
  createTestUser,
  createServer,
  initialAuthors,
  initialBooks,
} = require('./test_helper')

let server

before(async () => {
  await setupDatabase()
  server = createServer()
})

beforeEach(async () => {
  await seedDatabase()
})

after(async () => {
  await teardownDatabase()
})

// --- bookCount & authorCount ---

describe('bookCount and authorCount', () => {
  test('bookCount returns correct number of books', async () => {
    const response = await server.executeOperation({
      query: '{ bookCount }',
    })

    const result = response.body.singleResult
    assert.strictEqual(result.errors, undefined)
    assert.strictEqual(result.data.bookCount, initialBooks.length)
  })

  test('authorCount returns correct number of authors', async () => {
    const response = await server.executeOperation({
      query: '{ authorCount }',
    })

    const result = response.body.singleResult
    assert.strictEqual(result.errors, undefined)
    assert.strictEqual(result.data.authorCount, initialAuthors.length + 1)
  })
})

// --- allBooks ---

describe('allBooks', () => {
  const ALL_BOOKS = `
    query ($author: String, $genre: String) {
      allBooks(author: $author, genre: $genre) {
        title
        published
        author { name }
        genres
      }
    }
  `

  test('returns all books with required fields', async () => {
    const response = await server.executeOperation({
      query: ALL_BOOKS,
    })

    const result = response.body.singleResult
    assert.strictEqual(result.errors, undefined)
    assert.strictEqual(result.data.allBooks.length, initialBooks.length)

    const cleanCode = result.data.allBooks.find((b) => b.title === 'Clean Code')
    assert.ok(cleanCode, 'Clean Code should be in results')
    assert.strictEqual(cleanCode.author.name, 'Robert Martin')
    assert.strictEqual(cleanCode.published, 2008)
    assert.deepStrictEqual(cleanCode.genres, ['refactoring'])
  })

  test('filters by author', async () => {
    const response = await server.executeOperation({
      query: ALL_BOOKS,
      variables: { author: 'Robert Martin' },
    })

    const result = response.body.singleResult
    assert.strictEqual(result.errors, undefined)
    assert.strictEqual(result.data.allBooks.length, 2)
    result.data.allBooks.forEach((book) => {
      assert.strictEqual(book.author.name, 'Robert Martin')
    })
  })

  test('filters by genre', async () => {
    const response = await server.executeOperation({
      query: ALL_BOOKS,
      variables: { genre: 'refactoring' },
    })

    const result = response.body.singleResult
    assert.strictEqual(result.errors, undefined)
    assert.strictEqual(result.data.allBooks.length, 3)
    result.data.allBooks.forEach((book) => {
      assert.ok(book.genres.includes('refactoring'))
    })
  })

  test('filters by both author and genre', async () => {
    const response = await server.executeOperation({
      query: ALL_BOOKS,
      variables: { author: 'Robert Martin', genre: 'refactoring' },
    })

    const result = response.body.singleResult
    assert.strictEqual(result.errors, undefined)
    assert.strictEqual(result.data.allBooks.length, 1)
    assert.strictEqual(result.data.allBooks[0].title, 'Clean Code')
  })

  test('returns empty array for non-existent author', async () => {
    const response = await server.executeOperation({
      query: ALL_BOOKS,
      variables: { author: 'No Such Author' },
    })

    const result = response.body.singleResult
    assert.strictEqual(result.errors, undefined)
    assert.deepStrictEqual(result.data.allBooks, [])
  })
})

// --- allAuthors ---

describe('allAuthors', () => {
  test('returns all authors with book counts', async () => {
    const response = await server.executeOperation({
      query: '{ allAuthors { name born bookCount } }',
    })

    const result = response.body.singleResult
    assert.strictEqual(result.errors, undefined)
    assert.strictEqual(result.data.allAuthors.length, 4)

    const martin = result.data.allAuthors.find((a) => a.name === 'Robert Martin')
    assert.ok(martin)
    assert.strictEqual(martin.born, 1952)
    assert.strictEqual(martin.bookCount, 2)

    const fowler = result.data.allAuthors.find((a) => a.name === 'Martin Fowler')
    assert.ok(fowler)
    assert.strictEqual(fowler.born, 1963)
    assert.strictEqual(fowler.bookCount, 1)

    const kerievsky = result.data.allAuthors.find(
      (a) => a.name === 'Joshua Kerievsky',
    )
    assert.ok(kerievsky)
    assert.strictEqual(kerievsky.bookCount, 1)
  })
})

// --- me ---

describe('me', () => {
  test('returns null when not authenticated', async () => {
    const response = await server.executeOperation({
      query: '{ me { username favoriteGenre } }',
    })

    const result = response.body.singleResult
    assert.strictEqual(result.errors, undefined)
    assert.strictEqual(result.data.me, null)
  })

  test('returns current user when authenticated', async () => {
    const testUser = await createTestUser('testuser', 'refactoring')

    const response = await server.executeOperation(
      { query: '{ me { username favoriteGenre } }' },
      { contextValue: { currentUser: testUser } },
    )

    const result = response.body.singleResult
    assert.strictEqual(result.errors, undefined)
    assert.strictEqual(result.data.me.username, 'testuser')
    assert.strictEqual(result.data.me.favoriteGenre, 'refactoring')
  })
})
