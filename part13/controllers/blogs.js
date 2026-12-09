const router = require('express').Router()
const { Op } = require('sequelize')
const { Blog, User } = require('../models')
const { tokenExtractor, userExtractor } = require('../util/middleware')
const blogFinder = async (req, res, next) => {
  req.blog = await Blog.findByPk(req.params.id)
  if (!req.blog) return res.status(404).json({ error: 'blog not found' })
  next()
}
// GET /api/blogs?search=... (exercises 13.13-13.15: search, order by likes)
router.get('/', async (req, res) => {
  const where = {}
  if (req.query.search) {
    const search = `%${req.query.search}%`
    where[Op.or] = [
      { title: { [Op.iLike]: search } },
      { author: { [Op.iLike]: search } },
    ]
  }
  const blogs = await Blog.findAll({
    where,
    attributes: { exclude: ['userId'] },
    include: { model: User, attributes: ['id', 'name', 'username'] },
    order: [['likes', 'DESC']],
  })
  res.json(blogs)
})
router.get('/:id', blogFinder, (req, res) => res.json(req.blog))
router.post('/', tokenExtractor, userExtractor, async (req, res) => {
  const { author, title, url, likes, year } = req.body
  const blog = await Blog.create({ author, title, url, likes: likes || 0, year, userId: req.user.id })
  res.status(201).json(blog)
})
// Exercise 13.6: change the number of likes of a blog.
router.put('/:id', blogFinder, async (req, res) => {
  req.blog.likes = req.body.likes
  await req.blog.save()
  res.json(req.blog)
})
// Exercise 13.11: only the user who created a blog may delete it.
router.delete('/:id', tokenExtractor, userExtractor, blogFinder, async (req, res) => {
  if (req.blog.userId !== req.user.id) {
    return res.status(403).json({ error: 'only the creator of a blog may delete it' })
  }
  await req.blog.destroy()
  res.status(204).end()
})
module.exports = router
