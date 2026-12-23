
import 'dotenv/config'
import app from './app.js'
import { pool } from './lib/db.js'


const PORT = Number(process.env['PORT'] ?? 3000)

async function startServer() {
  if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    throw new Error('PORT must be a valid port number')
  }

  await pool.query('SELECT 1')

  const server = app.listen(PORT, () => {
    console.log(`Tall Fit API running at http://localhost:${PORT}`)
  })

  async function shutdown() {
    console.log('Shutting down Tall Fit API...')

    server.close(async () => {
      await pool.end()
      process.exit(0)
    })
  }

  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

startServer().catch(async (error: unknown) => {
  console.error('Failed to start Tall Fit API:', error)
  await pool.end()
  process.exitCode = 1
})
