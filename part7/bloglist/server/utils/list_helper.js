const _ = require('lodash')

const dummy = (_blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) {
    return null
  }
  return blogs.reduce((favorite, blog) => (blog.likes > favorite.likes ? blog : favorite))
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) {
    return null
  }
  const counts = _.countBy(blogs, 'author')
  const author = _.maxBy(Object.keys(counts), (a) => counts[a])
  return { author, blogs: counts[author] }
}

const mostLikes = (blogs) => {
  if (blogs.length === 0) {
    return null
  }
  const grouped = _.groupBy(blogs, 'author')
  const author = _.maxBy(Object.keys(grouped), (a) => _.sumBy(grouped[a], 'likes'))
  return { author, likes: _.sumBy(grouped[author], 'likes') }
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes,
}
