
import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchScholarshipById } from '../services/scholarshipService'
import './Pages.css'
import './ScholarshipDetails.css'

function ScholarshipDetails() {
  const { id } = useParams()

  // Store the scholarship retrieved from the API
  const [scholarship, setScholarship] = useState(null)

  // Track loading and errors
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch the scholarship when the page loads or ID changes
  useEffect(() => {
    async function loadScholarship() {
      try {
        const data = await fetchScholarshipById(id)
        setScholarship(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadScholarship()
  }, [id])

  // Display loading state
  if (loading) {
    return (
      <main className="page-container">
        <p>Loading scholarship...</p>
      </main>
    )
  }

  // Display error state
  if (error) {
    return (
      <main className="page-container">
        <h1>Unable to Load Scholarship</h1>
        <p>{error}</p>
        <Link to="/scholarships">
          Back to scholarships
        </Link>
      </main>
    )
  }

  // Display not found state
  if (!scholarship) {
    return (
      <main className="page-container">
        <h1>Scholarship not found</h1>
        <Link to="/scholarships">
          Back to scholarships
        </Link>
      </main>
    )
  }

  return (
    <main className="scholarship-details">
      <Link to="/scholarships" className="back-link">
        ← Back to scholarships
      </Link>

      <div className="details-content">
        <h1>{scholarship.title}</h1>

        {scholarship.organization && (
          <p className="details-organization">{scholarship.organization}</p>
        )}

        <div className="details-section">
          <p>{scholarship.description}</p>
        </div>

        {scholarship.eligibility && (
          <div className="details-section">
            <h2>Eligibility</h2>
            <p>{scholarship.eligibility}</p>
          </div>
        )}

        {scholarship.deadline && (
          <div className="deadline-section">
            <h2>Application deadline</h2>
            <p>{scholarship.deadline}</p>
          </div>
        )}

        {scholarship.applicationUrl && (
          <a
            href={scholarship.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View application
          </a>
        )}
      </div>
    </main>
  )
}

export default ScholarshipDetails
