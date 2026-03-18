import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Blog.css'

function Blog() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/blogs/published')
      if (response.ok) {
        const data = await response.json()
        setBlogs(data)
      }
    } catch (error) {
      console.error('Error fetching blogs:', error)
    } finally {
      setLoading(false)
    }
  }

  const categories = ['all', ...new Set(blogs.map(blog => blog.category))]
  
  const filteredBlogs = blogs.filter(blog => {
    const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.content.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  if (loading) {
    return (
      <div className="blog-page">
        <div className="loading-container">
          <div className="loading-spinner">☕</div>
          <p>Brewing our stories...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <section className="blog-hero">
        <div className="hero-background">
          <div className="hero-decoration hero-decoration-1">☕</div>
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Our Stories</h1>
          <p className="hero-subtitle">Brewing moments, sharing stories, creating memories</p>
          <p className="hero-description">
            Discover the tales behind every cup, tips for the perfect brew, 
            and the passion that drives Bean & Bloom
          </p>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="blog-controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search stories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Blog */}
      {filteredBlogs.length > 0 && (
        <section className="featured-blog">
          <div className="featured-container">
            <div className="featured-image">
              {filteredBlogs[0].image && (
                <img src={filteredBlogs[0].image} alt={filteredBlogs[0].title} />
              )}
              <div className="featured-badge">Featured</div>
            </div>
            <div className="featured-content">
              <span className="featured-category">{filteredBlogs[0].category}</span>
              <h2>{filteredBlogs[0].title}</h2>
              <p className="featured-excerpt">{filteredBlogs[0].content.substring(0, 200)}...</p>
              <div className="featured-meta">
                <span className="author">By {filteredBlogs[0].author}</span>
                <span className="date">{new Date(filteredBlogs[0].createdAt).toLocaleDateString()}</span>
                <span className="views">👁️ {filteredBlogs[0].views} views</span>
              </div>
              <Link to={`/blog/${filteredBlogs[0]._id}`} className="read-more-btn">
                Read Full Story →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="blog-grid-section">
        <div className="blog-grid">
          {filteredBlogs.slice(1).map((blog, index) => (
            <article key={blog._id} className="blog-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="blog-card-image">
                {blog.image ? (
                  <img src={blog.image} alt={blog.title} />
                ) : (
                  <div className="no-image">📖</div>
                )}
                <div className="blog-card-overlay">
                  <Link to={`/blog/${blog._id}`} className="view-btn">
                    Read Story
                  </Link>
                </div>
              </div>

              <div className="blog-card-content">
                <span className="blog-category">{blog.category}</span>
                <h3>{blog.title}</h3>
                <p className="blog-excerpt">{blog.content.substring(0, 100)}...</p>

                <div className="blog-tags">
                  {blog.tags.slice(0, 2).map((tag, idx) => (
                    <span key={idx} className="tag">#{tag}</span>
                  ))}
                </div>

                <div className="blog-footer">
                  <div className="blog-meta">
                    <span className="date">{new Date(blog.createdAt).toLocaleDateString()}</span>
                    <span className="views">👁️ {blog.views}</span>
                  </div>
                  <Link to={`/blog/${blog._id}`} className="blog-link">
                    →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <div className="no-blogs">
            <div className="no-blogs-icon">📚</div>
            <h3>No stories found</h3>
            <p>Try adjusting your search or filter</p>
          </div>
        )}
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-container">
          <div className="newsletter-content">
            <h2>Stay Brewed with Our Stories</h2>
            <p>Get the latest coffee tales and brewing tips delivered to your inbox</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn">Subscribe</button>
            </form>
          </div>
          <div className="newsletter-decoration">
            <div className="decoration-item">☕</div>
            <div className="decoration-item">📖</div>
            <div className="decoration-item">✨</div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog
