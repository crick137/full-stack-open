const { test, before, after } = require('node:test')
const { randomUUID } = require('node:crypto')
const assert = require('node:assert/strict')
const request = require('supertest')
const app = require('../app')
const { sequelize, connectToDatabase } = require('../util/db')
const api = request(app)
const TEST_PASSWORD = randomUUID() // generated per test run, never hardcoded
let token, token2, userId, blogId, blog2Id, testBlogId, readingId
const auth = (t) => ({ Authorization: `Bearer ${t}` })
before(async () => {
  await connectToDatabase()
  await sequelize.query('TRUNCATE blogs, users, reading_lists, sessions RESTART IDENTITY CASCADE')
  const user = await api.post('/api/users').send({ username: 'mluukkai@iki.fi', name: 'Matti Luukkainen', password: TEST_PASSWORD })
  assert.equal(user.status, 201)
  userId = user.body.id
  const login = await api.post('/api/login').send({ username: 'mluukkai@iki.fi', password: TEST_PASSWORD })
  assert.equal(login.status, 200)
  token = login.body.token
  const b1 = await api.post('/api/blogs').set(auth(token)).send({ author: 'Edsger W. Dijkstra', title: 'Go To Statement Considered Harmful', url: 'https://example.com/go-to-statement', likes: 5, year: 1995 })
  const b2 = await api.post('/api/blogs').set(auth(token)).send({ author: 'Robert C. Martin', title: 'Clean Code', url: 'https://example.com/clean-code', likes: 10, year: 2008 })
  const b3 = await api.post('/api/blogs').set(auth(token)).send({ author: 'Robert C. Martin', title: 'Clean Architecture', url: 'https://example.com/clean-architecture', likes: 7, year: 2017 })
  assert.equal(b1.status, 201); assert.equal(b2.status, 201); assert.equal(b3.status, 201)
  blogId = b1.body.id; blog2Id = b2.body.id
})
after(async () => { await sequelize.close() })
test('13.4: GET /api/blogs returns all blogs as JSON', async () => {
  const res = await api.get('/api/blogs').expect(200).expect('Content-Type', /application\/json/)
  assert.equal(res.body.length, 3)
  assert.ok(res.body.map((b) => b.title).includes('Clean Code'))
})
test('13.13: search by title is case-insensitive', async () => {
  const res = await api.get('/api/blogs?search=clean').expect(200)
  assert.equal(res.body.length, 2)
})
test('13.14: search also matches the author', async () => {
  const res = await api.get('/api/blogs?search=martin').expect(200)
  assert.equal(res.body.length, 2)
  assert.ok(res.body.every((b) => b.author === 'Robert C. Martin'))
})
test('13.15: blogs are ordered by likes descending', async () => {
  const res = await api.get('/api/blogs').expect(200)
  assert.equal(res.body[0].likes, 10)
  assert.equal(res.body[res.body.length - 1].likes, 5)
})
test('13.16: GET /api/authors aggregates articles and likes', async () => {
  const res = await api.get('/api/authors').expect(200)
  const martin = res.body.find((a) => a.author === 'Robert C. Martin')
  assert.equal(res.body[0].author, 'Robert C. Martin')
  assert.equal(Number(martin.articles), 2)
  assert.equal(Number(martin.likes), 17)
})
test('13.4: POST /api/blogs creates a blog, likes defaults to 0', async () => {
  const res = await api.post('/api/blogs').set(auth(token)).send({ author: 'Test Author', title: 'Test blog', url: 'https://example.com/test' }).expect(201)
  assert.equal(res.body.likes, 0)
  testBlogId = res.body.id
})
test('13.6: PUT /api/blogs/:id changes the number of likes', async () => {
  const res = await api.put(`/api/blogs/${blogId}`).send({ likes: 6 }).expect(200)
  assert.equal(res.body.likes, 6)
})
test('13.7: POST /api/blogs without a title fails with 400', async () => {
  await api.post('/api/blogs').set(auth(token)).send({ author: 'No Title', url: 'https://example.com/no-title' }).expect(400)
})
test('13.8: users can be created and listed, username can be changed', async () => {
  const created = await api.post('/api/users').send({ username: 'jami@iki.fi', name: 'Jami Kousa', password: TEST_PASSWORD }).expect(201)
  assert.equal(created.body.username, 'jami@iki.fi')
  const login2 = await api.post('/api/login').send({ username: 'jami@iki.fi', password: TEST_PASSWORD }).expect(200)
  token2 = login2.body.token
  const users = await api.get('/api/users').expect(200)
  assert.ok(users.body.length >= 2)
  const changed = await api.put('/api/users/jami@iki.fi').set(auth(token2)).send({ username: 'jami2@iki.fi' }).expect(200)
  assert.equal(changed.body.username, 'jami2@iki.fi')
})
test('13.9: a username that is not an email fails with the isEmail message', async () => {
  const res = await api.post('/api/users').send({ username: 'not-an-email', name: 'Bad', password: TEST_PASSWORD }).expect(400)
  assert.ok(JSON.stringify(res.body).includes('Validation isEmail on username failed'))
})
test('13.10: login with a wrong password fails, creating a blog without a token fails', async () => {
  await api.post('/api/login').send({ username: 'mluukkai@iki.fi', password: 'wrong' }).expect(401)
  await api.post('/api/blogs').send({ title: 'No token', url: 'https://example.com/x' }).expect(401)
})
test('13.11: only the creator may delete a blog', async () => {
  await api.delete(`/api/blogs/${blogId}`).set(auth(token2)).expect(403)
  const stillThere = await api.get(`/api/blogs/${blogId}`).expect(200)
  assert.equal(stillThere.body.id, blogId)
})
test('13.12: blogs show their user and users show their blogs', async () => {
  const blogs = await api.get('/api/blogs').expect(200)
  assert.equal(blogs.body.find((b) => b.id === blogId).user.username, 'mluukkai@iki.fi')
  const users = await api.get('/api/users').expect(200)
  const matti = users.body.find((u) => u.username === 'mluukkai@iki.fi')
  assert.ok(matti.blogs.length >= 3)
})
test('13.18: a blog year outside 1991..current year fails with 400', async () => {
  await api.post('/api/blogs').set(auth(token)).send({ title: 'Too old', url: 'https://example.com/old', year: 1800 }).expect(400)
  await api.post('/api/blogs').set(auth(token)).send({ title: 'Future', url: 'https://example.com/future', year: 2099 }).expect(400)
  const ok = await api.post('/api/blogs').set(auth(token)).send({ title: 'Year ok', url: 'https://example.com/ok', year: 2020 }).expect(201)
  assert.equal(ok.body.year, 2020)
})
test('13.17: migrations have been applied', async () => {
  const [rows] = await sequelize.query('SELECT name FROM migrations ORDER BY name')
  assert.equal(rows.length, 5)
})
test('13.20: a blog can be added to the reading list and the user route shows it', async () => {
  const created = await api.post('/api/readinglists').set(auth(token)).send({ blogId, userId }).expect(201)
  readingId = created.body.id
  assert.equal(created.body.read, false)
  const user = await api.get(`/api/users/${userId}`).expect(200)
  assert.equal(user.body.readings.length, 1)
  assert.equal(user.body.readings[0].id, blogId)
})
test('13.21: the reading list shows whether a blog has been read', async () => {
  const user = await api.get(`/api/users/${userId}`).expect(200)
  assert.ok(JSON.stringify(user.body.readings[0]).includes('"read":false'))
})
test('13.22: the owner can mark a reading list entry as read, others cannot', async () => {
  await api.put(`/api/readinglists/${readingId}`).set(auth(token2)).send({ read: true }).expect(403)
  const res = await api.put(`/api/readinglists/${readingId}`).set(auth(token)).send({ read: true }).expect(200)
  assert.equal(res.body.read, true)
})
test('13.23: the reading list can be filtered with ?read=', async () => {
  const read = await api.get(`/api/users/${userId}?read=true`).expect(200)
  assert.equal(read.body.readings.length, 1)
  const unread = await api.get(`/api/users/${userId}?read=false`).expect(200)
  assert.equal(unread.body.readings.length, 0)
})
test('13.4: the owner can delete their own blog', async () => {
  await api.delete(`/api/blogs/${testBlogId}`).set(auth(token)).expect(204)
  await api.get(`/api/blogs/${testBlogId}`).expect(404)
})
test('13.24: after logout the old token no longer works, a new login does', async () => {
  const created = await api.post('/api/users').send({ username: 'logout@iki.fi', name: 'Logout User', password: TEST_PASSWORD }).expect(201)
  const login = await api.post('/api/login').send({ username: 'logout@iki.fi', password: TEST_PASSWORD }).expect(200)
  const oldToken = login.body.token
  await api.delete('/api/logout').set(auth(oldToken)).expect(204)
  await api.post('/api/blogs').set(auth(oldToken)).send({ title: 'Expired', url: 'https://example.com/expired' }).expect(401)
  const loginAgain = await api.post('/api/login').send({ username: 'logout@iki.fi', password: TEST_PASSWORD }).expect(200)
  await api.post('/api/blogs').set(auth(loginAgain.body.token)).send({ title: 'After relogin', url: 'https://example.com/relogin' }).expect(201)
  assert.ok(created.body.id)
})
