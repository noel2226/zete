
import pool from '../config/db.js'

// Get all community posts
export async function getAllPosts() {
  const result = await pool.query(`
    SELECT
      posts.id,
      posts.category,
      posts.title,
      posts.content,
      posts.created_at AS "createdAt",
      users.full_name AS author
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.created_at DESC
  `)

  return result.rows
}

// Create a new community post
export async function createPost(post) {
  const {
    userId,
    category,
    title,
    content,
  } = post

  const result = await pool.query(
    `INSERT INTO posts (
      user_id,
      category,
      title,
      content
    )
    VALUES ($1, $2, $3, $4)
    RETURNING
      id,
      user_id AS "userId",
      category,
      title,
      content,
      created_at AS "createdAt"`,
    [userId, category, title, content]
  )

  return result.rows[0]
}

// Get all comments belonging to a specific post
export async function getCommentsByPostId(postId) {
  const result = await pool.query(
    `SELECT
      comments.id,
      comments.post_id AS "postId",
      comments.content,
      comments.created_at AS "createdAt",
      users.full_name AS author
    FROM comments
    JOIN users ON comments.user_id = users.id
    WHERE comments.post_id = $1
    ORDER BY comments.created_at ASC`,
    [postId]
  )

  return result.rows
}

// Create a new comment
export async function createComment(comment) {
  const { postId, userId, content } = comment

  const result = await pool.query(
    `INSERT INTO comments (
      post_id,
      user_id,
      content
    )
    VALUES ($1, $2, $3)
    RETURNING
      id,
      post_id AS "postId",
      user_id AS "userId",
      content,
      created_at AS "createdAt"`,
    [postId, userId, content]
  )

  return result.rows[0]
}