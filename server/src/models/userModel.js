
import pool from '../config/db.js'

// Find a user by their email address
export async function getUserByEmail(email) {
  const result = await pool.query(
    `SELECT
      id,
      full_name AS "fullName",
      email,
      password_hash AS "passwordHash"
    FROM users
    WHERE email = $1`,
    [email]
  )

  return result.rows[0]
}

// Create a new user
export async function createUser(user) {
  const { fullName, email, passwordHash } = user

  const result = await pool.query(
    `INSERT INTO users (
      full_name,
      email,
      password_hash
    )
    VALUES ($1, $2, $3)
    RETURNING
      id,
      full_name AS "fullName",
      email,
      created_at AS "createdAt"`,
    [fullName, email, passwordHash]
  )

  return result.rows[0]
}
