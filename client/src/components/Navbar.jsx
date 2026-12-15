
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">
          <h2>Zete ዘተ</h2>
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/news">News</Link>
        <Link to="/scholarships">Scholarships</Link>
        <Link to="/community">Community</Link>
        <Link to="/about">About</Link>
      </div>

      <div className="nav-actions">
        {isAuthenticated ? (
          <>
            <span>Welcome, {user?.fullName}</span>
            <button onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/signup">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
