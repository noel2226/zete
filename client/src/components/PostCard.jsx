
import { useState, useEffect } from 'react'
import {
  fetchComments,
  addComment,
} from '../services/communityService'
import './PostCard.css'
import { useAuth } from '../context/AuthContext'

function PostCard({ post }) {
  const { user, isAuthenticated } = useAuth()
  const [comments, setComments] = useState([])
  const [commentText, setCommentText] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  // Load comments from the backend
  useEffect(() => {
    async function loadComments() {
      try {
        const data = await fetchComments(post.id)
        setComments(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadComments()
  }, [post.id])

  // Submit a new comment
  
async function handleCommentSubmit(event) {
  event.preventDefault()

  if (!isAuthenticated) {
    setError('Please log in to comment.')
    return
  }

  setSubmitting(true)
  setError('')

  try {
    const newComment = await addComment(post.id, {
      content: commentText,
    })

    setComments((previousComments) => [
      ...previousComments,
      {
        ...newComment,
        author: user.fullName,
      },
    ])

    setCommentText('')
  } catch (err) {
    setError(err.message)
  } finally {
    setSubmitting(false)
  }
}

  return (
    <article className="post-card">
      <div className="post-header">
        <div className="post-author">
          <h3>{post.author}</h3>
          <span>{post.date}</span>
        </div>

        <span className="post-category">
          {post.category}
        </span>
      </div>

      <div className="post-content">
        <h2>{post.title}</h2>
        <p>{post.content}</p>
      </div>

      <div className="comments-section">
        <h3>Comments ({comments.length})</h3>

        {loading ? (
          <p>Loading comments...</p>
        ) : comments.length > 0 ? (
          <div className="comments-list">
            {comments.map((comment) => (
              <div className="comment" key={comment.id}>
                <strong>{comment.author}</strong>
                <p>{comment.content}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-comments">
            No comments yet. Be the first to respond!
          </p>
        )}

        {error && <p role="alert">{error}</p>}

        <form
          className="comment-form"
          onSubmit={handleCommentSubmit}
        >
          <input
            type="text"
            placeholder="Write a comment..."
            value={commentText}
            onChange={(event) => setCommentText(event.target.value)}
            required
          />

          <button type="submit" disabled={submitting || !isAuthenticated}>
            {submitting ? 'Commenting...' : 'Comment'}
          </button>
        </form>
      </div>
    </article>
  )
}

export default PostCard
