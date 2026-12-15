
import jwt from 'jsonwebtoken'

// Verify that a request comes from an authenticated user
export function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization

    // Check whether an authorization token was provided
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        status: 'error',
        message: 'Authentication required. Please log in.',
      })
    }

    // Extract the token from the Authorization header
    const token = authHeader.split(' ')[1]

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        status: 'error',
        message: 'Authentication configuration error.',
      })
    }

    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // Attach the authenticated user's information to the request
    req.user = decoded

    // Allow the request to continue
    next()
  } catch (error) {
    return res.status(401).json({
      status: 'error',
      message: 'Invalid or expired authentication token.',
    })
  }
}
