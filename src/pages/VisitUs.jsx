import './VisitUs.css'

function VisitUs() {
  const timeSlots = [
    {
      id: 1,
      time: 'Morning',
      icon: '🌅',
      title: 'Golden Hour Vibes',
      description: 'Start your day with our freshly brewed coffee and morning light streaming through our windows. Perfect for early risers and breakfast lovers.',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
      hover: 'Morning Light',
      highlights: ['Fresh Pastries', 'Quiet Ambiance', 'Best WiFi Time']
    },
    {
      id: 2,
      time: 'Afternoon',
      icon: '☀️',
      title: 'Midday Escape',
      description: 'Take a break from your busy day. Our cozy corners are perfect for work, meetings, or catching up with friends over lunch.',
      image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&q=80',
      hover: 'Afternoon Glow',
      highlights: ['Business Meetings', 'Lunch Specials', 'Social Vibes']
    },
    {
      id: 3,
      time: 'Evening',
      icon: '🌙',
      title: 'Sunset Dreams',
      description: 'As the sun sets, our cafe transforms into a magical space. Enjoy live music, warm lighting, and the perfect atmosphere for dates or relaxation.',
      image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80',
      hover: 'Rainy Evenings',
      highlights: ['Live Music', 'Romantic Ambiance', 'Special Events']
    }
  ]

  return (
    <div className="visit-us-page">
      <section className="visit-hero">
        <h1>Visit Us</h1>
        <p>Experience Bean & Bloom in All Its Glory</p>
      </section>

      {/* Best Time to Visit Section */}
      <section className="best-time-section">
        <div className="container">
          <h2 className="section-title">Best Time to Visit</h2>
          <p className="section-subtitle">Each moment brings its own magic</p>
          
          <div className="time-slots-grid">
            {timeSlots.map(slot => (
              <div key={slot.id} className="time-slot-card">
                <div className="slot-image-wrapper">
                  <img src={slot.image} alt={slot.time} className="slot-image" />
                  <div className="slot-overlay">
                    <span className="hover-text">{slot.hover}</span>
                  </div>
                </div>
                <div className="slot-content">
                  <div className="slot-header">
                    <span className="slot-icon">{slot.icon}</span>
                    <h3>{slot.time}</h3>
                  </div>
                  <h4 className="slot-title">{slot.title}</h4>
                  <p className="slot-desc">{slot.description}</p>
                  <div className="slot-highlights">
                    {slot.highlights.map((highlight, idx) => (
                      <span key={idx} className="highlight-tag">{highlight}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Info Section */}
      <section className="location-info-section">
        <div className="container">
          <div className="info-grid">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>Location</h3>
              <p>123 Coffee Street</p>
              <p>Cafe District, City 12345</p>
              <a href="#" className="btn btn-outline">Get Directions</a>
            </div>

            <div className="info-card">
              <div className="info-icon">⏰</div>
              <h3>Opening Hours</h3>
              <div className="hours-list">
                <div className="hour-item">
                  <span>Mon - Fri</span>
                  <span>7:00 AM - 9:00 PM</span>
                </div>
                <div className="hour-item">
                  <span>Saturday</span>
                  <span>8:00 AM - 10:00 PM</span>
                </div>
                <div className="hour-item">
                  <span>Sunday</span>
                  <span>8:00 AM - 8:00 PM</span>
                </div>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3>Contact</h3>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Email: hello@beanbloom.com</p>
              <p>WhatsApp: +1 (555) 123-4567</p>
            </div>

            <div className="info-card">
              <div className="info-icon">🎉</div>
              <h3>Special Events</h3>
              <p>Open Mic: Every Friday 7 PM</p>
              <p>Live Music: Weekends 6-9 PM</p>
              <p>Coffee Tasting: 2nd Saturday 3 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="amenities-section">
        <div className="container">
          <h2 className="section-title">What We Offer</h2>
          <div className="amenities-grid">
            <div className="amenity-item">
              <span className="amenity-icon">📶</span>
              <h4>Free WiFi</h4>
              <p>High-speed internet for work & browsing</p>
            </div>
            <div className="amenity-item">
              <span className="amenity-icon">🪑</span>
              <h4>Comfortable Seating</h4>
              <p>Cozy chairs and spacious tables</p>
            </div>
            <div className="amenity-item">
              <span className="amenity-icon">🎵</span>
              <h4>Live Music</h4>
              <p>Regular performances & events</p>
            </div>
            <div className="amenity-item">
              <span className="amenity-icon">🍽️</span>
              <h4>Food & Beverages</h4>
              <p>Premium coffee & fresh pastries</p>
            </div>
            <div className="amenity-item">
              <span className="amenity-icon">🚻</span>
              <h4>Clean Facilities</h4>
              <p>Well-maintained restrooms</p>
            </div>
            <div className="amenity-item">
              <span className="amenity-icon">♿</span>
              <h4>Accessibility</h4>
              <p>Wheelchair friendly entrance</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="visit-cta">
        <div className="container">
          <h2>Ready to Visit?</h2>
          <p>We're waiting for you with a warm cup of coffee</p>
          <a href="/contact" className="btn btn-light">Make a Reservation</a>
        </div>
      </section>
    </div>
  )
}

export default VisitUs
