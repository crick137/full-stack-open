const { MongoMemoryServer } = require('mongodb-memory-server')
const { spawn } = require('child_process')
const path = require('path')

async function startTestBackend() {
  const mongod = await MongoMemoryServer.create()
  const uri = mongod.getUri()

  const backendPath = path.join(__dirname, '..', '..', 'library-backend')
  const backendProcess = spawn('node', ['index.js'], {
    cwd: backendPath,
    env: {
      ...process.env,
      NODE_ENV: 'test',
      MONGODB_URI: uri,
      JWT_SECRET: 'test-secret-key',
      PORT: '4000',
    },
    stdio: 'inherit',
  })

  backendProcess.on('error', (err) => {
    console.error('Failed to start backend:', err)
    process.exit(1)
  })

  const cleanup = () => {
    backendProcess.kill()
    mongod.stop()
  }

  process.on('SIGINT', cleanup)
  process.on('SIGTERM', cleanup)
  process.on('exit', cleanup)
}

startTestBackend()
