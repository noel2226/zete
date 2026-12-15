import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { addNews } from '../services/newsService'
import './Pages.css'
import './News.css'

export default function SubmitNews() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const title = fields.get('title').trim()
    const body = fields.get('body').trim()
    const sourceUrl = fields.get('sourceUrl').trim()

    if (!title || !body) {
      setError('Enter a headline and the article text.')
      return
    }

    setError('')
    setSubmitting(true)
    try {
      const article = await addNews({ title, body, sourceUrl: sourceUrl || null })
      navigate(`/news/${article.id}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="page-container news-page">
      <Link to="/news">Back to News</Link>
      <h1>Submit News</h1>
      {isAuthenticated ? (
        <form className="news-form" onSubmit={handleSubmit}>
          <label htmlFor="news-title">Headline</label>
          <input id="news-title" name="title" required />
          <label htmlFor="news-body">Article text</label>
          <textarea id="news-body" name="body" rows={8} required />
          <label htmlFor="news-source">Source URL (optional)</label>
          <input id="news-source" name="sourceUrl" type="url" placeholder="https://"/>
          {error && <p role="alert">{error}</p>}
          <button type="submit" disabled={submitting}>
            {submitting ? 'Publishing...' : 'Publish News'}
          </button>
        </form>
      ) : (
        <p><Link to="/login">Log in</Link> to publish a news article.</p>
      )}
    </main>
  )
}
