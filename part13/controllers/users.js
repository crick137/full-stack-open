const router = require('express').Router()
const bcrypt = require('bcryptjs')
const { User, Blog, ReadingList } = require('../models')
const { tokenExtractor, userExtractor } = require('../util/middleware')
router.get('/', async (req, res) => {
  const users = await User.findAll({
    attributes: { exclude: ['passwordHash'] },
    include: { model: Blog, attributes: ['id', 'author', 'title', 'url', 'likes', 'year'] },
  })
  res.json(users)
})
// GET /api/users/:id (exercises 13.20-13.23): also returns the reading list.
// ?read=true / ?read=false filters it by the read flag.
router.get('/:id', async (req, res) => {
  const readingWhere = {}
  if (req.query.read === 'true') readingWhere.read = true
  if (req.query.read === 'false') readingWhere.read = false
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ['passwordHash'] },
    include: [
      { model: Blog, attributes: ['id', 'author', 'title', 'url', 'likes', 'year'] },
      {
        model: Blog, as: 'readings',
        attributes: ['id', 'author', 'title', 'url', 'likes', 'year'],
        through: { attributes: ['id', 'read'], where: readingWhere },
      },
    ],
  })
  if (!user) return res.status(404).json({ error: 'user not found' })
  res.json(user)
})
router.post('/', async (req, res) => {
  const { username, name, password } = req.body
  if (!password || password.length < 3) {
    return res.status(400).json({ error: 'password must be at least 3 characters long' })
  }
  const passwordHash = await bcrypt.hash(password, 10)
  const user = await User.create({ username, name, passwordHash })
  res.status(201).json({ id: user.id, username: user.username, name: user.name })
})
// Exercise 13.8: change a user's username. An admin may also change 'disabled'.
router.put('/:username', tokenExtractor, userExtractor, async (req, res) => {
  const user = await User.findOne({ where: { username: req.params.username } })
  if (!user) return res.status(404).json({ error: 'user not found' })
  if (req.body.username) user.username = req.body.username
  if (req.body.disabled !== undefined) {
    if (!req.user.admin) return res.status(403).json({ error: 'only an admin can change disabled status' })
    user.disabled = req.body.disabled
  }
  await user.save()
  res.json({ id: user.id, username: user.username, name: user.name, disabled: user.disabled })
})
module.exports = router
