import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import './BlogDetail.css'

function BlogDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [relatedBlogs, setRelatedBlogs] = useState([])

  useEffect(() => {
    fetchBlogDetail()
  }, [id])

  const fetchBlogDetail = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/blogs/${id}`)
      if (response.ok) {
        const data = await response.json()
        setBlog(data)
        fetchRelatedBlogs(data.category)
      } else {
        console.error('Blog not found')
      }
    } catch (error) {
      console.error('Error fetching blog:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchRelatedBlogs = async (category) => {
    try {
      const response = await fetch('http://localhost:8000/api/blogs/published')
      if (response.ok) {
        const data = await response.json()
        const related = data
          .filter(b => b.category === category && b._id !== id)
          .slice(0, 3)
        setRelatedBlogs(related)
      }
    } catch (error) {
      console.error('Error fetching related blogs:', error)
    }
  }

  if (loading) {
    return (
      <div className="blog-detail-page">
        <div className="loading-container">
          <div className="loading-spinner">☕</div>
          <p>Brewing your story...</p>
        </div>
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="blog-detail-page">
        <div className="error-container">
          <div className="error-icon">📖</div>
          <h2>Blog Not Found</h2>
          <p>Sorry, we couldn't find the blog you're looking for.</p>
          <Link to="/blog" className="back-btn">← Back to Blogs</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="blog-detail-page">
      {/* Back Button */}
      <button className="back-button" onClick={() => navigate('/blog')}>
        ← Back to Blogs
      </button>

      {/* Hero Section */}
      <section className="blog-detail-hero">
        <div className="hero-image-container">
          {blog.image ? (
            <img src={blog.image} alt={blog.title} className="hero-image" />
          ) : (
            <div className="no-image-hero">📖</div>
          )}
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <span className="blog-category-badge">{blog.category}</span>
          <h1 className="blog-title">{blog.title}</h1>
          <div className="blog-meta">
            <span className="author">✍️ By {blog.author}</span>
            <span className="date">📅 {new Date(blog.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <span className="views">👁️ {blog.views} views</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="blog-detail-container">
        <article className="blog-detail-content">
          <div className="blog-body">
            {blog.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="blog-paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="blog-tags-section">
              <h4>Tags:</h4>
              <div className="tags-container">
                {blog.tags.map((tag, index) => (
                  <span key={index} className="tag-badge">#{tag}</span>
                ))}
              </div>
            </div>
          )}

          {/* Author Info */}
          <div className="author-info">
            <div className="author-avatar">✍️</div>
            <div className="author-details">
              <h4>{blog.author}</h4>
              <p>Coffee enthusiast and storyteller at Bean & Bloom Cafe</p>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="blog-sidebar">
          {/* Share Section */}
          <div className="share-section">
            <h4>Share This Story</h4>
            <div className="share-buttons">
              <button className="share-btn facebook" title="Share on Facebook">f</button>
              <button className="share-btn twitter" title="Share on Twitter">𝕏</button>
              <button className="share-btn linkedin" title="Share on LinkedIn">in</button>
              <button className="share-btn copy" title="Copy Link">🔗</button>
            </div>
          </div>

          {/* Related Blogs */}
          {relatedBlogs.length > 0 && (
            <div className="related-blogs-section">
              <h4>Related Stories</h4>
              <div className="related-blogs-list">
                {relatedBlogs.map(relatedBlog => (
                  <Link 
                    key={relatedBlog._id} 
                    to={`/blog/${relatedBlog._id}`}
                    className="related-blog-item"
                  >
                    <div className="related-blog-image">
                      {relatedBlog.image ? (
                        <img src={relatedBlog.image} alt={relatedBlog.title} />
                      ) : (
                        <div className="no-image-small">📖</div>
                      )}
                    </div>
                    <div className="related-blog-info">
                      <h5>{relatedBlog.title}</h5>
                      <span className="related-date">{new Date(relatedBlog.createdAt).toLocaleDateString()}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Newsletter */}
          <div className="newsletter-widget">
            <h4>Stay Brewed</h4>
            <p>Get our latest stories delivered to your inbox</p>
            <form onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email" 
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn">Subscribe</button>
            </form>
          </div>
        </aside>
      </div>

      {/* Navigation to Other Blogs */}
      <section className="blog-navigation">
        <Link to="/blog" className="nav-link">
          ← Back to All Stories
        </Link>
      </section>
    </div>
  )
}

export default BlogDetail
