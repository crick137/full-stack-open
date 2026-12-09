const Blog = require('./blog')
const User = require('./user')
const ReadingList = require('./readinglist')
const Session = require('./session')
// A blog belongs to the user who created it (exercises 13.10-13.12).
Blog.belongsTo(User)
User.hasMany(Blog)
// Reading list: many-to-many between users and blogs (exercises 13.19-13.23).
// The alias 'readings' is used so a user's own blogs and reading list do not clash.
User.belongsToMany(Blog, { through: ReadingList, as: 'readings' })
Blog.belongsToMany(User, { through: ReadingList, as: 'readers' })
// Sessions (exercise 13.24).
Session.belongsTo(User)
User.hasMany(Session)
module.exports = { Blog, User, ReadingList, Session }
