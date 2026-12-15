
import { useState, useEffect } from 'react'
import PostCard from '../components/PostCard'
import {
  fetchPosts,
  addPost,
} from '../services/communityService'
import './Pages.css'
import './Community.css'
import { useAuth } from '../context/AuthContext'

function Community() {
  const { user, isAuthenticated } = useAuth()
  const [posts, setPosts] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('Question')

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  // Load posts from the backend
  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await fetchPosts()
        setPosts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

  // Submit a new post
  
async function handleSubmit(event) {
  event.preventDefault()

  if (!isAuthenticated) {
    setError('Please log in to publish a post.')
    return
  }

  setSubmitting(true)
  setError('')

  try {
    const newPost = await addPost({
      category,
      title,
      content,
    })

    setPosts((previousPosts) => [
      {
        ...newPost,
        author: user.fullName,
        date: new Date(newPost.createdAt).toLocaleDateString(),
      },
      ...previousPosts,
    ])

    setTitle('')
    setContent('')
    setCategory('Question')
  } catch (err) {
    setError(err.message)
  } finally {
    setSubmitting(false)
  }
}

  return (
    <main className="community-page">
      <div className="community-header">
        <h1>Zete Community</h1>
        <p>
          Ask questions, share experiences, and help others grow.
        </p>
      </div>

      <form className="create-post-form" onSubmit={handleSubmit}>
        <h2>Share something with the community</h2>

        <input
          type="text"
          placeholder="Give your post a title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="Question">Question</option>
          <option value="Experience">Experience</option>
          <option value="Resource">Resource</option>
        </select>

        <textarea
          placeholder="What would you like to share?"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows="4"
          required
        />

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Publishing...' : 'Publish Post'}
        </button>
      </form>

      <section className="community-feed">
        <h2>Recent Discussions</h2>

        {loading ? (
          <p>Loading community posts...</p>
        ) : error && posts.length === 0 ? (
          <p>{error}</p>
        ) : posts.length > 0 ? (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={{
                ...post,
                date: new Date(post.createdAt).toLocaleDateString(),
              }}
            />
          ))
        ) : (
          <p>No posts yet. Be the first to share something!</p>
        )}
      </section>
    </main>
  )
}

export default Community
