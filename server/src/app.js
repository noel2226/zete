// 1. Third-party dependencies
import cors from 'cors'
import express from 'express'

// 2. Internal routes
import authRoutes from './routes/authRoutes.js'
import communityRoutes from './routes/communityRoutes.js'
import newsRoutes from './routes/newsRoutes.js'
import scholarshipRoutes from './routes/scholarshipRoutes.js'

const app = express()

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
}))

app.use(express.json())

// API Routes
app.use('/api/news', newsRoutes)
app.use('/api/scholarships', scholarshipRoutes)
app.use('/api/community', communityRoutes)
app.use('/api/auth', authRoutes)

// Health endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Zete API is running!',
  })
})

export default app
