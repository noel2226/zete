
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import ScholarshipCard from '../components/ScholarshipCard'
import { fetchScholarships } from '../services/scholarshipService'
import './Pages.css'
import './Scholarships.css'

function Scholarships() {
  // Store scholarships retrieved from the backend
  const [scholarships, setScholarships] = useState([])

  // Track loading and error states
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [searchTerm, setSearchTerm] = useState('')

  // Fetch scholarships when the page loads
  useEffect(() => {
    async function loadScholarships() {
      try {
        const data = await fetchScholarships()
        setScholarships(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadScholarships()
  }, [])

  const query = searchTerm.trim().toLowerCase()
  const filteredScholarships = scholarships.filter((item) =>
    item.title.toLowerCase().includes(query) ||
    item.organization?.toLowerCase().includes(query)
  )

  return (
    <main className="scholarships-page">
      <div className="scholarships-header">
        <h1>Scholarships</h1>
        <p>Find scholarships shared by the Zete community and check how to apply.</p>
        <Link to="/submit-scholarship" className="scholarship-submit-link">Submit a Scholarship</Link>
      </div>

      <div className="scholarships-controls">
        <input
          type="text"
          aria-label="Search scholarships"
          placeholder="Search by scholarship or organization"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading scholarships...</p>
      ) : error ? (
        <p>{error}</p>
      ) : filteredScholarships.length > 0 ? (
        <div className="scholarship-grid">
          {filteredScholarships.map((item) => (
            <ScholarshipCard
              key={item.id}
              id={item.id}
              title={item.title}
              organization={item.organization}
              deadline={item.deadline}
            />
          ))}
        </div>
      ) : (
        <p className="no-results">No scholarships found.</p>
      )}
    </main>
  )
}

export default Scholarships
