const API_URL = 'http://localhost:5000/api'

export async function fetchScholarships() {
  const response = await fetch(`${API_URL}/scholarships`)

  if (!response.ok) {
    throw new Error('Failed to fetch scholarships')
  }

  const result = await response.json()

  return result.data
}

export async function fetchScholarshipById(id) {
  const response = await fetch(`${API_URL}/scholarships/${id}`)

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to fetch scholarship')
  }

  return result.data
}

export async function addScholarship(scholarship) {
  const token = sessionStorage.getItem('zeteToken')

  const response = await fetch(`${API_URL}/scholarships`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(scholarship),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to create scholarship')
  }

  return result.data
}
