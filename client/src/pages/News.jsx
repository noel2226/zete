import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import NewsCard from '../components/NewsCard'
import { fetchNews } from '../services/newsService'
import './Pages.css'
import './News.css'

export default function News() {
  const [articles, setArticles] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchNews(controller.signal)
      .then(setArticles)
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message)
      })
    return () => controller.abort()
  }, [])

  return (
    <main className="page-container news-page">
      <header>
        <h1>News</h1>
        <p>Education updates and announcements from the Zete community.</p>
        <Link to="/submit-news">Submit News</Link>
      </header>
      {error ? (
        <p role="alert">{error}</p>
      ) : articles === null ? (
        <p role="status">Loading news...</p>
      ) : articles.length ? (
        <div className="news-feed">
          {articles.map((article) => <NewsCard key={article.id} article={article} />)}
        </div>
      ) : (
        <p>No news has been posted yet.</p>
      )}
    </main>
  )
}
