require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const { limiter } = require('./middleware/rateLimiter')

const authRoutes = require('./routes/auth')
const dataRoutes = require('./routes/data')

const app = express()

// Middleware
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(limiter)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'NHS Health Access API is running' })
})

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/data', dataRoutes)

module.exports = app
