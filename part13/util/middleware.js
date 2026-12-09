const jwt = require('jsonwebtoken')
const { SECRET } = require('./config')
const { User, Session } = require('../models')
// Extracts the Bearer token and verifies it. Used by every route that
// requires a logged-in user (exercises 13.10-13.12, 13.22, 13.24).
const tokenExtractor = (req, res, next) => {
  const authorization = req.get('authorization')
  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    req.token = authorization.substring(7)
  }
  if (!req.token) return res.status(401).json({ error: 'token missing' })
  try {
    req.decodedToken = jwt.verify(req.token, SECRET)
  } catch (error) {
    return res.status(401).json({ error: 'token invalid' })
  }
  next()
}
// Loads the token's user and checks that the session still exists
// (exercise 13.24: a logged-out / expired token must no longer work)
// and that the user has not been disabled.
const userExtractor = async (req, res, next) => {
  const user = await User.findByPk(req.decodedToken.id)
  if (!user) return res.status(401).json({ error: 'user not found' })
  if (user.disabled) return res.status(401).json({ error: 'account disabled' })
  const session = await Session.findOne({ where: { token: req.token, userId: user.id } })
  if (!session) return res.status(401).json({ error: 'session expired or logged out' })
  req.user = user
  next()
}
const unknownEndpoint = (req, res) => res.status(404).json({ error: 'unknown endpoint' })
const errorHandler = (error, req, res, next) => {
  console.error(error.message)
  if (error.name === 'SequelizeValidationError') {
    return res.status(400).json({ error: error.errors.map((e) => e.message) })
  }
  if (error.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({ error: error.errors.map((e) => e.message) })
  }
  if (error.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({ error: 'referenced resource does not exist' })
  }
  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'token invalid' })
  }
  return res.status(500).json({ error: 'internal server error' })
}
module.exports = { tokenExtractor, userExtractor, unknownEndpoint, errorHandler }
