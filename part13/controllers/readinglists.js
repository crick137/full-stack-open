const router = require('express').Router()
const { ReadingList } = require('../models')
const { tokenExtractor, userExtractor } = require('../util/middleware')
router.post('/', tokenExtractor, userExtractor, async (req, res) => {
  const { blogId, userId } = req.body
  const entry = await ReadingList.create({ blogId, userId })
  res.status(201).json(entry)
})
// Exercise 13.22: mark a blog in the reading list as read (own list only).
router.put('/:id', tokenExtractor, userExtractor, async (req, res) => {
  const entry = await ReadingList.findByPk(req.params.id)
  if (!entry) return res.status(404).json({ error: 'reading list entry not found' })
  if (entry.userId !== req.user.id) {
    return res.status(403).json({ error: 'only the owner of a reading list may mark it as read' })
  }
  entry.read = req.body.read
  await entry.save()
  res.json(entry)
})
module.exports = router
