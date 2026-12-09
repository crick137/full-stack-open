const router = require('express').Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { SECRET } = require('../util/config')
const { User, Session } = require('../models')
router.post('/', async (req, res) => {
  const { username, password } = req.body
  const user = await User.findOne({ where: { username } })
  const passwordCorrect = user && password
    ? await bcrypt.compare(password, user.passwordHash)
    : false
  if (!user || !passwordCorrect) {
    return res.status(401).json({ error: 'invalid username or password' })
  }
  if (user.disabled) return res.status(401).json({ error: 'account disabled' })
  const token = jwt.sign({ username: user.username, id: user.id }, SECRET)
  await Session.create({ userId: user.id, token })
  res.json({ token, username: user.username, name: user.name })
})
module.exports = router
