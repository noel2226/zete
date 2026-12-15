import express from 'express'

import {
    register,
    login,
} from '../controllers/authController.js'

const router = express.Router()

// Register a new account
router.post('/register', register)

// Log in to an existing account
router.post('/login', login)

export default router