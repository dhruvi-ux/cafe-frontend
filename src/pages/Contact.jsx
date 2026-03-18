import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for contacting us! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const contactMethods = [
    {
      icon: '📍',
      title: 'Visit Us',
      details: ['123 Coffee Street', 'Cafe District, City 12345'],
      color: '#d4a574'
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: ['+91 98765 43210', 'Mon-Sun: 9:00 AM - 10:00 PM'],
      color: '#c9956f'
    },
    {
      icon: '✉️',
      title: 'Email Us',
      details: ['hello@beanbloom.com', 'Response within 24 hours'],
      color: '#b8845f'
    },
    {
      icon: '⏰',
      title: 'Opening Hours',
      details: ['Mon-Fri: 7:00 AM - 9:00 PM', 'Sat-Sun: 8:00 AM - 10:00 PM'],
      color: '#a77350'
    }
  ]

  const socialLinks = [
    { icon: '📱', name: 'Instagram', handle: '@beanbloomcafe' },
    { icon: '👍', name: 'Facebook', handle: 'Bean & Bloom Cafe' },
    { icon: '🐦', name: 'Twitter', handle: '@beanbloom' },
    { icon: '📌', name: 'Pinterest', handle: 'beanbloomcafe' }
  ]

  const whyContactUs = [
    '🎯 Event Bookings & Catering',
    '💼 Business Partnerships',
    '🎤 Host Your Event',
    '📧 Newsletter Signup',
    '💬 Feedback & Suggestions',
    '🤝 Collaboration Opportunities'
  ]

  const faqItems = [
    {
      q: 'Do you offer catering services?',
      a: 'Yes! We offer customized catering packages for events, meetings, and celebrations. Contact us for details.'
    },
    {
      q: 'Can I book a private event?',
      a: 'Absolutely! We have a beautiful space available for private events. Reach out to discuss your requirements.'
    },
    {
      q: 'Do you have WiFi?',
      a: 'Yes, we provide free high-speed WiFi for all our guests. Perfect for work or study sessions.'
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept cash, all major credit/debit cards, and digital payment methods like UPI and wallets.'
    }
  ]

  return (
    <div className="contact">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-content">
          <h1>Get in Touch</h1>
          <p>We'd love to hear from you. Reach out to us anytime!</p>
        </div>
      </section>

      {/* Quick Contact Methods */}
      <section className="quick-contact">
        <div className="container">
          <div className="contact-methods-grid">
            {contactMethods.map((method, index) => (
              <div key={index} className="contact-method-card" style={{ borderTopColor: method.color }}>
                <div className="method-icon">{method.icon}</div>
                <h3>{method.title}</h3>
                {method.details.map((detail, i) => (
                  <p key={i}>{detail}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-wrapper">
            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Send Us a Message</h2>
              <p className="form-subtitle">Have a question or feedback? Fill out the form below and we'll get back to you shortly.</p>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="form-group">
                    <label>Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="How can we help?"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Tell us your thoughts, questions, or feedback..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-submit">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Why Contact Us, Follow Us, Special Offer - One Row */}
      <section className="contact-highlights">
        <div className="container">
          <div className="highlights-grid">
            {/* Why Contact Us */}
            <div className="highlight-card">
              <h3>💬 Why Contact Us?</h3>
              <div className="highlight-content">
                {whyContactUs.map((item, idx) => (
                  <div key={idx} className="highlight-item">{item}</div>
                ))}
              </div>
            </div>

            {/* Follow Us */}
            <div className="highlight-card">
              <h3>📱 Follow Us</h3>
              <div className="social-grid">
                {socialLinks.map((social, index) => (
                  <div key={index} className="social-card">
                    <span className="social-icon">{social.icon}</span>
                    <p className="social-name">{social.name}</p>
                    <p className="social-handle">{social.handle}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Special Offer */}
            <div className="highlight-card special-offer-card">
              <h3>✨ Special Offer</h3>
              <div className="offer-content">
                <p className="offer-text">First-time visitors get</p>
                <p className="offer-discount">15% OFF</p>
                <p className="offer-text">on your first order!</p>
                <p className="offer-code">Use code: <strong>WELCOME15</strong></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - One Row */}
      <section className="faq-section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            {faqItems.map((item, idx) => (
              <div key={idx} className="faq-item">
                <h4>{item.q}</h4>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
