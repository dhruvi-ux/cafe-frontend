import { useState, useEffect } from 'react'
import './OurStory.css'

function OurStory() {
  const [activeTimeline, setActiveTimeline] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / totalScroll) * 100
      setScrollProgress(progress)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const timeline = [
    { year: '2018', title: 'The Dream Begins', desc: 'Started in a small kitchen with a big dream', icon: '💭', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80' },
    { year: '2019', title: 'First Cafe Opens', desc: 'Welcomed our first customers with open arms', icon: '🏠', image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80' },
    { year: '2020', title: 'Community Love', desc: 'Became the neighborhood favorite spot', icon: '❤️', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&q=80' },
    { year: '2024', title: 'Today', desc: 'Serving happiness, one cup at a time', icon: '☕', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80' }
  ]

  const values = [
    { icon: '🌿', title: 'Sustainability', desc: 'Ethically sourced beans from fair-trade farms', detail: 'We partner with sustainable farms' },
    { icon: '❤️', title: 'Community', desc: 'Building connections through coffee', detail: 'Your neighborhood gathering place' },
    { icon: '✨', title: 'Quality', desc: 'Excellence in every single cup', detail: 'Premium ingredients always' },
    { icon: '🤝', title: 'Integrity', desc: 'Honest, transparent, and authentic', detail: 'What you see is what you get' }
  ]

  const team = [
    { name: 'Sarah Chen', role: 'Founder & Head Barista', image: 'https://randomuser.me/api/portraits/women/44.jpg', quote: 'Coffee is my passion, people are my purpose', specialty: 'Latte Art Master' },
    { name: 'Michael Torres', role: 'Master Roaster', image: 'https://randomuser.me/api/portraits/men/32.jpg', quote: 'Every bean tells a story', specialty: 'Coffee Sourcing Expert' },
    { name: 'Emma Wilson', role: 'Pastry Chef', image: 'https://randomuser.me/api/portraits/women/68.jpg', quote: 'Baking with love, serving with joy', specialty: 'Artisan Baker' }
  ]

  return (
    <div className="our-story-page">
      {/* Progress Bar */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>

      {/* Hero Section */}
      <section className="story-hero">
        <div className="hero-decoration">
          <div className="deco-circle deco-1"></div>
          <div className="deco-circle deco-2"></div>
          <div className="deco-circle deco-3"></div>
        </div>
        <div className="hero-content">
          <span className="hero-badge">Since 2018</span>
          <h1 className="hero-title">Our Story</h1>
          <p className="hero-subtitle">Where Passion Meets Perfection</p>
          <div className="hero-divider"></div>
          <p className="hero-description">
            Bean & Bloom was born from a simple love for great coffee and meaningful connections. 
            What started as a dream has blossomed into a community haven.
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <h2 className="section-title">Our Journey</h2>
          <p className="section-subtitle">Every great story has a beginning</p>
          
          <div className="timeline-container">
            {timeline.map((item, index) => (
              <div 
                key={index} 
                className={`timeline-item ${activeTimeline === index ? 'active' : ''} ${index % 2 === 0 ? 'left' : 'right'}`}
                onMouseEnter={() => setActiveTimeline(index)}
              >
                <div className="timeline-content">
                  <div className="timeline-image">
                    <img src={item.image} alt={item.title} />
                    <div className="timeline-icon">{item.icon}</div>
                  </div>
                  <div className="timeline-text">
                    <span className="timeline-year">{item.year}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
            <div className="timeline-line"></div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">What We Believe In</h2>
          <p className="section-subtitle">Our core values guide everything we do</p>
          
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon-wrapper">
                  <span className="value-icon">{value.icon}</span>
                </div>
                <h3>{value.title}</h3>
                <p className="value-desc">{value.desc}</p>
                <p className="value-detail">{value.detail}</p>
                <div className="value-line"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-subtitle">The passionate people behind your perfect cup</p>
          
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image-wrapper">
                  <img src={member.image} alt={member.name} />
                  <div className="team-overlay">
                    <p className="team-quote">"{member.quote}"</p>
                  </div>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <span className="team-specialty">{member.specialty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon">☕</div>
              <span className="stat-number">50,000+</span>
              <span className="stat-label">Cups Served</span>
            </div>
            <div className="stat-item">
              <div className="stat-icon">😊</div>
              <span className="stat-number">5,000+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat-item">
              <div className="stat-icon">🌟</div>
              <span className="stat-number">15+</span>
              <span className="stat-label">Coffee Varieties</span>
            </div>
            <div className="stat-item">
              <div className="stat-icon">🌿</div>
              <span className="stat-number">100%</span>
              <span className="stat-label">Organic Beans</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="story-cta">
        <div className="cta-content">
          <h2>Be Part of Our Story</h2>
          <p>Visit us and create your own coffee memories</p>
          <a href="/visit-us" className="cta-button">Visit Our Cafe</a>
        </div>
      </section>
    </div>
  )
}

export default OurStory
