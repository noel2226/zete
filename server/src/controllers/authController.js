
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

import {
  getUserByEmail,
  createUser,
} from '../models/userModel.js'

// Register a new user
export async function register(req, res) {
  try {
    const { fullName, email, password } = req.body

    // Validate required fields
    if (!fullName?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Full name, email, and password are required.',
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        status: 'error',
        message: 'Password must be at least 8 characters long.',
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    // Check whether the email is already registered
    const existingUser = await getUserByEmail(normalizedEmail)

    if (existingUser) {
      return res.status(409).json({
        status: 'error',
        message: 'An account with this email already exists.',
      })
    }

    // Hash the password before saving it
    const passwordHash = await bcrypt.hash(password, 12)

    const newUser = await createUser({
      fullName: fullName.trim(),
      email: normalizedEmail,
      passwordHash,
    })

    res.status(201).json({
      status: 'success',
      message: 'Account created successfully.',
      data: newUser,
    })
  } catch (error) {
    console.error('Registration error:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Unable to register account.',
    })
  }
}

// Log in an existing user
export async function login(req, res) {
  try {
    const { email, password } = req.body

    if (!email?.trim() || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email and password are required.',
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    // Find the user by email
    const user = await getUserByEmail(normalizedEmail)

    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid email or password.',
      })
    }

    // Compare the submitted password with the stored hash
    const passwordMatches = await bcrypt.compare(
      password,
      user.passwordHash
    )

    if (!passwordMatches) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid email or password.',
      })
    }

    // Create an authentication token
    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    res.status(200).json({
      status: 'success',
      message: 'Login successful.',
      data: {
        user: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
        },
        token,
      },
    })
  } catch (error) {
    console.error('Login error:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Unable to log in.',
    })
  }
}
