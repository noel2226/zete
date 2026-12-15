
import { createContext, useContext, useState } from 'react'
import {
  loginUser,
  logoutUser,
} from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // Restore the user when the application starts
  const [user, setUser] = useState(() => {
    const storedUser = sessionStorage.getItem('zeteUser')

    return storedUser ? JSON.parse(storedUser) : null
  })

  const [token, setToken] = useState(() =>
    sessionStorage.getItem('zeteToken')
  )

  // Log in and update the application's authentication state
  async function login(credentials) {
    const data = await loginUser(credentials)

    setUser(data.user)
    setToken(data.token)

    return data
  }

  // Log out and clear authentication information
  function logout() {
    logoutUser()
    setUser(null)
    setToken(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook for accessing authentication
export function useAuth() {
  return useContext(AuthContext)
}
