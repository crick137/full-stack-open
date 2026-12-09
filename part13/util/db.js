const { Sequelize } = require('sequelize')
const { Umzug, SequelizeStorage } = require('umzug')
const { DATABASE_URL } = require('./config')
const sequelize = new Sequelize(DATABASE_URL, { dialect: 'postgres', logging: false })
const umzug = new Umzug({
  migrations: { glob: 'migrations/*.js' },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize, tableName: 'migrations' }),
  logger: console,
})
const runMigrations = async () => {
  const migrations = await umzug.up()
  console.log('Migrations up to date', { files: migrations.map((m) => m.name) })
}
const rollbackMigration = async () => { await umzug.down() }
const connectToDatabase = async () => {
  try {
    await sequelize.authenticate()
    await runMigrations()
    console.log('connected to the database')
  } catch (error) {
    console.log('failed to connect to the database:', error)
    return process.exit(1)
  }
}
module.exports = { sequelize, connectToDatabase, rollbackMigration, runMigrations }
