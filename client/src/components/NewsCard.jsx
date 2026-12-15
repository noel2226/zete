import { Link } from 'react-router-dom'
import './NewsCard.css'

export default function NewsCard({ article }) {
  return (
    <article className="news-card">
      {article.createdAt && (
        <time dateTime={article.createdAt}>
          {new Date(article.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
        </time>
      )}
      <h2><Link to={`/news/${article.id}`}>{article.title}</Link></h2>
      <p>{article.body}</p>
    </article>
  )
}
