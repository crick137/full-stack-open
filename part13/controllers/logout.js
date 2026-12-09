const router = require('express').Router()
const { Session } = require('../models')
const { tokenExtractor } = require('../util/middleware')
// Exercise 13.24: delete the session, so the token stops working.
router.delete('/', tokenExtractor, async (req, res) => {
  await Session.destroy({ where: { token: req.token } })
  res.status(204).end()
})
module.exports = router
