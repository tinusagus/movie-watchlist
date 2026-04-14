import express from 'express'
import { connectDB, disconnectDB } from './config/db.js'

// import routes
import movieRoutes from './routes/movieRoutes.js'
import authRoutes from './routes/authRoutes.js'
import watchlistRoutes from './routes/watchlistRoutes.js'

connectDB()

const app = express()

// Body parsing middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// API ROUTES
app.use('/movies', movieRoutes)
app.use('/auth', authRoutes)
app.use('/watchlist', watchlistRoutes)

app.get('/hello', (req, res) => {
  res.json({ message: 'Hello, World!' })
})

const PORT = 5001

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

// handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.log('unhandled rejection: ', err)
  server.close(async () => {
    await disconnectDB()
    process.exit(1)
  })
})

process.on('uncaughtException', async (err) => {
  console.log('Uncaught Exception: ', err)
  await disconnectDB()
  process.exit(1)
})

process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down gracefully')
  server.close(async () => {
    await disconnectDB()
    process.exit(0)
  })
})
