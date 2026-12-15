
import { Link } from 'react-router-dom'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Education News
          <br />
          and Scholarships
        </h1>

        <p>
          Follow updates in education, find funding for your studies,
          and share what you’re learning with the Zete community.
        </p>

        <div className="hero-buttons">
          <Link to="/news" className="primary-btn">
            Read News
          </Link>

          <Link to="/scholarships" className="secondary-btn">
            Browse Scholarships
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
