import app from './app.js'
import pool from './config/db.js'

const PORT = process.env.PORT || 5000

async function startServer() {
  try {
    // Test the PostgreSQL connection
    await pool.query('SELECT NOW()')

    console.log('Connected to PostgreSQL successfully!')

    // Start the Express server
    app.listen(PORT, () => {
      console.log(`Zete server is running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Unable to connect to PostgreSQL:', error.message)
    process.exit(1)
  }
}

startServer()