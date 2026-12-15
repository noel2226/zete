
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addScholarship } from '../services/scholarshipService'
import './Pages.css'
import './SubmitScholarship.css'

function SubmitScholarship() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    category: 'Scholarship',
    organization: '',
    description: '',
    eligibility: '',
    applicationUrl: '',
    deadline: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)
    setError('')

    try {
      await addScholarship({ ...formData, deadline: formData.deadline || null })
      navigate('/scholarships')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="submit-scholarship-page">
      <h1>Submit a Scholarship</h1>
      <p>Share a scholarship with the Zete community.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Scholarship name</label>
        <input
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label htmlFor="organization">Organization</label>
        <input
          id="organization"
          name="organization"
          value={formData.organization}
          onChange={handleChange}
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label htmlFor="eligibility">Eligibility</label>
        <textarea
          id="eligibility"
          name="eligibility"
          value={formData.eligibility}
          onChange={handleChange}
        />

        <label htmlFor="applicationUrl">Application URL</label>
        <input
          id="applicationUrl"
          name="applicationUrl"
          type="url"
          value={formData.applicationUrl}
          onChange={handleChange}
        />

        <label htmlFor="deadline">Application deadline</label>
        <input
          id="deadline"
          name="deadline"
          type="date"
          value={formData.deadline}
          onChange={handleChange}
        />

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Scholarship'}
        </button>
      </form>
    </main>
  )
}

export default SubmitScholarship
