const NEWS_URL = 'http://localhost:5000/api/news'

async function readNewsResponse(response) {
  if (!response.ok) {
    const result = await response.json().catch(() => ({}))
    throw new Error(result.message || 'The news request failed. Please try again.')
  }

  const result = await response.json()
  return result.data
}

export async function fetchNews(signal) {
  const response = await fetch(NEWS_URL, { signal })
  return readNewsResponse(response)
}

export async function fetchNewsById(id, signal) {
  const response = await fetch(`${NEWS_URL}/${encodeURIComponent(id)}`, { signal })
  return readNewsResponse(response)
}

export async function addNews(article) {
  const token = sessionStorage.getItem('zeteToken')
  const response = await fetch(NEWS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(article),
  })
  return readNewsResponse(response)
}
