require('dotenv').config()
const DATABASE_URL = process.env.DATABASE_URL
const SECRET = process.env.SECRET
const PORT = process.env.PORT || 3001
if (!DATABASE_URL) throw new Error('DATABASE_URL is not set (see .env.example)')
if (!SECRET) throw new Error('SECRET is not set (see .env.example)')
module.exports = { DATABASE_URL, SECRET, PORT }
