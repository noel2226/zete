import { Link } from 'react-router-dom'
import './ScholarshipCard.css'

function ScholarshipCard({ id, title, organization, deadline }) {
  return (
    <Link
      to={`/scholarships/${id}`}
      className="scholarship-card"
    >
      <h2>{title}</h2>

      {organization && <p>{organization}</p>}

      {deadline && <p>Deadline: {deadline}</p>}

      <span className="view-details">
        View details →
      </span>
    </Link>
  )
}

export default ScholarshipCard
