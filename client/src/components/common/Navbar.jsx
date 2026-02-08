import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Health App
        </Link>
        <div className="navbar-links">
          <Link to="/about">About</Link>
          <Link to="/learn">Learn</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
