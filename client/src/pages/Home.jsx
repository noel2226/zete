
import { useState, useEffect } from 'react'
import NewsCard from '../components/NewsCard'
import ScholarshipCard from '../components/ScholarshipCard'
import Hero from '../components/Hero'
import { fetchNews } from '../services/newsService'
import { fetchScholarships } from '../services/scholarshipService'
import './Home.css'

function LatestSection({ title, loadItems, emptyMessage, renderItem }) {
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const data = await loadItems()
        if (active) setItems(data.slice(0, 3))
      } catch (err) {
        if (active) setError(err.message)
      }
    }

    load()
    return () => { active = false }
  }, [loadItems])

  return (
    <section className="home-feed">
      <h2>{title}</h2>
      {error ? (
        <p role="alert">{error}</p>
      ) : items === null ? (
        <p>Loading…</p>
      ) : items.length === 0 ? (
        <p>{emptyMessage}</p>
      ) : (
        <div className="home-feed-grid">{items.map(renderItem)}</div>
      )}
    </section>
  )
}

function Home() {
  return (
    <main>
      <Hero />
      <LatestSection
        title="Latest News"
        loadItems={fetchNews}
        emptyMessage="No news has been posted yet."
        renderItem={(article) => <NewsCard key={article.id} article={article} />}
      />
      <LatestSection
        title="Latest Scholarships"
        loadItems={fetchScholarships}
        emptyMessage="No scholarships have been posted yet."
        renderItem={(scholarship) => <ScholarshipCard key={scholarship.id} {...scholarship} />}
      />
    </main>
  )
}

export default Home
