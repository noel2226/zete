
const API_URL = 'http://localhost:5000/api'

// Register a new user
export async function registerUser(user) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(user),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Registration failed')
  }

  return result.data
}

// Log in an existing user
export async function loginUser(credentials) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.message || 'Login failed')
  }

  // Store the token and user information for this browser session
  sessionStorage.setItem('zeteToken', result.data.token)
  sessionStorage.setItem('zeteUser', JSON.stringify(result.data.user))

  return result.data
}

// Log out the current user
export function logoutUser() {
  sessionStorage.removeItem('zeteToken')
  sessionStorage.removeItem('zeteUser')
}
