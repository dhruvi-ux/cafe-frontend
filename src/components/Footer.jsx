import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-logo">
            <span className="logo-icon">☕</span>
            Bean & Bloom
          </h3>
          <p className="footer-desc">
            Experience the perfect blend of artisanal coffee and cozy ambiance. 
            Where every cup tells a story.
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/menu">Menu</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Opening Hours</h4>
          <ul className="footer-hours">
            <li><span>Monday - Friday</span><span>7:00 AM - 9:00 PM</span></li>
            <li><span>Saturday</span><span>8:00 AM - 10:00 PM</span></li>
            <li><span>Sunday</span><span>8:00 AM - 8:00 PM</span></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul className="footer-contact">
            <li>📍 123 Coffee Street, Cafe District</li>
            <li>📞 +1 (555) 123-4567</li>
            <li>✉️ hello@beanbloom.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Bean & Bloom. All rights reserved. Crafted with ❤️ and ☕</p>
      </div>
    </footer>
  )
}

export default Footer
