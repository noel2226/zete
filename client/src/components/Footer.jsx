
import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-brand">
          <h2>Zete ዘተ</h2>
          <p>
            Education news, scholarships, and discussions with the Zete community.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/news">News</Link>
          <Link to="/scholarships">Scholarships</Link>
          <Link to="/community">Community</Link>
        </div>

        <div className="footer-links">
          <h3>About</h3>
          <Link to="/about">About Zete</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {currentYear} Zete. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
