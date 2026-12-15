import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchNewsById } from '../services/newsService'
import './Pages.css'
import './News.css'

export default function NewsDetails() {
  const { id } = useParams()
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchNewsById(id, controller.signal)
      .then((article) => setResult({ id, article }))
      .catch((err) => {
        if (!controller.signal.aborted) setResult({ id, error: err.message })
      })
    return () => controller.abort()
  }, [id])

  const article = result?.article

  return (
    <main className="page-container news-page">
      <Link to="/news">Back to News</Link>
      {result?.id !== id ? (
        <p role="status">Loading article...</p>
      ) : result.error ? (
        <p role="alert">{result.error}</p>
      ) : (
        <article className="news-article">
          <h1>{article.title}</h1>
          <div className="news-byline">
            {article.postedByName && <span>By {article.postedByName}</span>}
            {article.createdAt && (
              <time dateTime={article.createdAt}>
                {new Date(article.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}
              </time>
            )}
          </div>
          <p className="news-body">{article.body}</p>
          {/^https?:\/\//i.test(article.sourceUrl) && (
            <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">
              Read the original source
            </a>
          )}
        </article>
      )}
    </main>
  )
}
