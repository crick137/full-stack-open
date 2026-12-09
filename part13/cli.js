// Exercise 13.3: CLI that prints all blogs, using pg directly (no Sequelize).
// Usage: node cli.js
require('dotenv').config()
const { Pool } = require('pg')
const main = async () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL })
  try {
    const { rows } = await pool.query('SELECT author, title, likes FROM blogs ORDER BY id')
    rows.forEach((blog) => console.log(`${blog.author}: '${blog.title}', ${blog.likes} likes`))
  } finally {
    await pool.end()
  }
}
main().catch((error) => { console.error(error); process.exit(1) })
