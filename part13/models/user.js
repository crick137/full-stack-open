const { Model, DataTypes } = require('sequelize')
const { sequelize } = require('../util/db')
class User extends Model {}
User.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  username: {
    type: DataTypes.TEXT,
    allowNull: false,
    unique: true,
    // Exercise 13.9: the username must be a valid email address.
    validate: { isEmail: { msg: 'Validation isEmail on username failed' } },
  },
  name: { type: DataTypes.TEXT, allowNull: false },
  passwordHash: { type: DataTypes.TEXT, allowNull: false },
  admin: { type: DataTypes.BOOLEAN, defaultValue: false },
  disabled: { type: DataTypes.BOOLEAN, defaultValue: false },
  // Exercise 13.8: timestamps are NOT disabled for users.
}, { sequelize, underscored: true, timestamps: true, modelName: 'user' })
module.exports = User
