import { Link } from 'react-router-dom'
import { useState, useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import './Navbar.css'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          <span className="logo-icon">☕</span>
          <span className="logo-text">Beans & Bloom</span>
        </Link>
        
        {/* Center Navigation Links */}
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/menu" className="nav-link" onClick={() => setIsOpen(false)}>Menu</Link>
          <Link to="/blog" className="nav-link" onClick={() => setIsOpen(false)}>Blog</Link>
          <Link to="/our-story" className="nav-link" onClick={() => setIsOpen(false)}>Our Story</Link>
          <Link to="/gallery" className="nav-link" onClick={() => setIsOpen(false)}>Gallery</Link>
          <Link to="/visit-us" className="nav-link" onClick={() => setIsOpen(false)}>Visit Us</Link>
          <Link to="/contact" className="nav-link" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>

        {/* Right Side Icons */}
        <div className="nav-icons">
          <button className="nav-icon-btn" title="Search">
            🔍
          </button>
          <Link to="/cart" className="nav-icon-btn" title="Cart">
            🛒
          </Link>
          <button className="nav-icon-btn theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'day' ? 'Evening' : 'Day'} Mode`}>
            {theme === 'day' ? '🌙' : '☀️'}
          </button>
          <Link to="/profile" className="nav-icon-btn" title="Profile">
            👤
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
