const { Model, DataTypes } = require('sequelize')
const { sequelize } = require('../util/db')
class Blog extends Model {}
Blog.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  author: { type: DataTypes.TEXT },
  title: { type: DataTypes.TEXT, allowNull: false },
  url: { type: DataTypes.TEXT, allowNull: false },
  likes: { type: DataTypes.INTEGER, defaultValue: 0 },
  // Exercise 13.18: year must be between 1991 and the current year.
  year: {
    type: DataTypes.INTEGER,
    validate: {
      min: { args: 1991, msg: 'year must be at least 1991' },
      max: { args: new Date().getFullYear(), msg: 'year must not be in the future' },
    },
  },
}, { sequelize, underscored: true, timestamps: true, modelName: 'blog' })
module.exports = Blog
