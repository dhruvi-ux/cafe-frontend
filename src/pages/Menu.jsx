import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Menu.css'

function Menu() {
  const [menuData, setMenuData] = useState(null)
  const [activeCategory, setActiveCategory] = useState(null)
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    fetchMenuData()
  }, [])

  const fetchMenuData = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/menu')
      if (response.ok) {
        const data = await response.json()
        setMenuData(data)
        const firstCategory = Object.keys(data)[0]
        setActiveCategory(firstCategory)
      }
    } catch (err) {
      console.log('Error fetching menu:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (item) => {
    addToCart({
      ...item,
      size: 'Medium',
      customizations: []
    })
    navigate('/cart')
  }

  if (loading) {
    return <div className="menu-loading">☕ Loading menu...</div>
  }

  const currentCategoryData = menuData?.[activeCategory]
  const items = currentCategoryData?.items || []

  return (
    <div className="menu-page">
      {/* Hero Section */}
      <section className="menu-hero">
        <div className="hero-content">
          <h1>Our Menu</h1>
          <p>Crafted with passion, served with love</p>
        </div>
      </section>

      {/* Menu Container with Sidebar */}
      <div className="menu-container">
        {/* Sidebar */}
        <aside className="menu-sidebar">
          <div className="sidebar-header">
            <h3>Categories</h3>
            <div className="sidebar-divider"></div>
          </div>

          <div className="category-list">
            {Object.entries(menuData || {}).map(([key, category]) => (
              <button
                key={key}
                className={`category-btn ${activeCategory === key ? 'active' : ''}`}
                onClick={() => setActiveCategory(key)}
              >
                <span className="cat-icon">{category.icon}</span>
                <div className="cat-info">
                  <span className="cat-name">{category.name}</span>
                  <span className="cat-badge">{category.items?.length || 0} items</span>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="menu-content">
          {/* Category Header */}
          <div className="category-header">
            <div className="header-top">
              <h2>{currentCategoryData?.name}</h2>
              <span className="category-badge">{items.length} items</span>
            </div>
            {currentCategoryData?.description && (
              <p className="category-thought">{currentCategoryData.description}</p>
            )}
          </div>

          {/* Menu Items Grid */}
          <div className="menu-items-grid">
            {items.length > 0 ? (
              items.map((item, index) => (
                <div key={item._id} className="menu-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="card-image-wrapper">
                    <div className="card-image">
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <div className="no-image">📷</div>
                      )}
                    </div>
                    <div className="card-overlay">
                      <button 
                        className="add-btn"
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>

                  <div className="card-content">
                    <h3>{item.name}</h3>
                    <p className="card-desc">{item.desc}</p>
                    <div className="card-footer">
                      <span className="card-price">₹{item.price}</span>
                      {item.rating && (
                        <span className="card-rating">
                          <span className="star">⭐</span>
                          <span className="rating-value">{item.rating}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-items">No items available in this category</div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default Menu
