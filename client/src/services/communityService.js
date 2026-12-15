const API_URL = 'http://localhost:5000/api'

// Fetch all community posts
export async function fetchPosts() {
  const response = await fetch(`${API_URL}/community/posts`)

  if (!response.ok) {
    throw new Error('Failed to fetch community posts')
  }

  const result = await response.json()

  return result.data
}

// Create a new community post

export async function addPost(post) {
  const token = sessionStorage.getItem('zeteToken')

  const response = await fetch(`${API_URL}/community/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(post),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to create post')
  }

  return result.data
}


// Fetch comments belonging to a specific post
export async function fetchComments(postId) {
  const response = await fetch(
    `${API_URL}/community/posts/${postId}/comments`
  )

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to fetch comments')
  }

  return result.data
}

// Create a comment on a specific post

export async function addComment(postId, comment) {
  const token = sessionStorage.getItem('zeteToken')

  const response = await fetch(
    `${API_URL}/community/posts/${postId}/comments`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(comment),
    }
  )

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Failed to create comment')
  }

  return result.data
}