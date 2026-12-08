const router = require('express').Router()
const Blog = require('../models/blog')
const User = require('../models/user')

// Only used by the Playwright end-to-end tests (exercises 5.17-5.23).
// The router is mounted in app.js only when NODE_ENV is 'test'.
router.post('/reset', async (request, response) => {
  await Blog.deleteMany({})
  await User.deleteMany({})
  response.status(204).end()
})

module.exports = router
