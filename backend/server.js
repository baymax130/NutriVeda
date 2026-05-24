import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import routes from './routes/index.js'
import { errorHandler } from './middleware/errorHandler.js'
import { testConnection } from './config/database.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'nutriveda-api' })
})

app.use('/api', routes)
app.use(errorHandler)

async function startServer() {
  try {
    await testConnection()
    app.listen(PORT, () => {
      console.log(`Nutriveda API running on http://localhost:${PORT}`)
    })
  } catch (err) {
    console.error('Failed to start server:', err.message)
    process.exit(1)
  }
}

startServer()
