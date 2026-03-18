import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Profile.css'

function Profile() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [orders, setOrders] = useState([])
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      navigate('/register')
      return
    }
    
    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    
    const savedOrders = localStorage.getItem('orders')
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders))
    }
    
    setLoading(false)
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    navigate('/register')
  }

  const getTotalSpent = () => {
    return orders.reduce((sum, order) => sum + (parseFloat(order.total) || 0), 0).toFixed(2)
  }

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="loading-spinner"></div>
        <p>Loading your profile...</p>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="profile-container">
      {/* Hero Header with Background */}
      <section className="profile-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="profile-avatar-large">
            <span className="avatar-text">{user.name.charAt(0).toUpperCase()}</span>
            <div className="avatar-ring"></div>
          </div>
          <h1 className="profile-name">{user.name}</h1>
          <p className="profile-email">{user.email}</p>
          
          <div className="quick-stats">
            <div className="quick-stat">
              <div className="stat-icon">📦</div>
              <div className="stat-info">
                <span className="stat-value">{orders.length}</span>
                <span className="stat-label">Total Orders</span>
              </div>
            </div>
            <div className="quick-stat">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <span className="stat-value">₹{getTotalSpent()}</span>
                <span className="stat-label">Total Spent</span>
              </div>
            </div>
            <div className="quick-stat">
              <div className="stat-icon">⭐</div>
              <div className="stat-info">
                <span className="stat-value">VIP</span>
                <span className="stat-label">Member Status</span>
              </div>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            <span className="logout-icon">🚪</span>
            Logout
          </button>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="profile-tabs">
        <div className="tabs-container">
          <button
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <span className="tab-icon">📊</span>
            <span className="tab-text">Overview</span>
          </button>
          <button
            className={`tab-button ${activeTab === 'personal' ? 'active' : ''}`}
            onClick={() => setActiveTab('personal')}
          >
            <span className="tab-icon">👤</span>
            <span className="tab-text">Personal Info</span>
          </button>
          <button
            className={`tab-button ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <span className="tab-icon">🛍️</span>
            <span className="tab-text">My Orders</span>
          </button>
          <button
            className={`tab-button ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <span className="tab-icon">⚙️</span>
            <span className="tab-text">Settings</span>
          </button>
        </div>
      </section>

      {/* Main Content */}
      <section className="profile-content">
        <div className="content-wrapper">
          
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="tab-content">
              <div className="welcome-banner">
                <div className="banner-content">
                  <h2>Welcome back, {user.name.split(' ')[0]}! ☕</h2>
                  <p>Here's what's happening with your account today</p>
                </div>
                <div className="banner-image">
                  <span className="banner-emoji">🎉</span>
                </div>
              </div>

              <div className="overview-grid">
                <div className="overview-card">
                  <div className="card-header">
                    <h3>Recent Activity</h3>
                    <span className="card-badge">Latest</span>
                  </div>
                  <div className="activity-list">
                    {orders.slice(0, 3).map((order, index) => (
                      <div key={index} className="activity-item">
                        <div className="activity-icon">🛒</div>
                        <div className="activity-details">
                          <p className="activity-title">Order #{order.id || `ORD-${index + 1001}`}</p>
                          <p className="activity-date">{order.date || new Date().toLocaleDateString()}</p>
                        </div>
                        <div className="activity-amount">₹{order.total}</div>
                      </div>
                    ))}
                    {orders.length === 0 && (
                      <div className="no-activity">
                        <p>No recent orders</p>
                        <button className="explore-menu-btn" onClick={() => navigate('/menu')}>
                          Explore Menu
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="overview-card">
                  <div className="card-header">
                    <h3>Quick Actions</h3>
                  </div>
                  <div className="quick-actions">
                    <button className="quick-action-btn" onClick={() => navigate('/menu')}>
                      <span className="action-icon">🍽️</span>
                      <span className="action-text">Order Food</span>
                    </button>
                    <button className="quick-action-btn" onClick={() => setActiveTab('orders')}>
                      <span className="action-icon">📦</span>
                      <span className="action-text">View Orders</span>
                    </button>
                    <button className="quick-action-btn" onClick={() => navigate('/contact')}>
                      <span className="action-icon">💬</span>
                      <span className="action-text">Contact Us</span>
                    </button>
                    <button className="quick-action-btn" onClick={() => setActiveTab('settings')}>
                      <span className="action-icon">⚙️</span>
                      <span className="action-text">Settings</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="stats-cards">
                <div className="stat-card">
                  <div className="stat-card-icon">📈</div>
                  <div className="stat-card-content">
                    <h4>Total Orders</h4>
                    <p className="stat-card-value">{orders.length}</p>
                    <span className="stat-card-label">All time</span>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-card-icon">💵</div>
                  <div className="stat-card-content">
                    <h4>Total Spent</h4>
                    <p className="stat-card-value">₹{getTotalSpent()}</p>
                    <span className="stat-card-label">Lifetime value</span>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-card-icon">🎯</div>
                  <div className="stat-card-content">
                    <h4>Favorite Items</h4>
                    <p className="stat-card-value">{orders.length > 0 ? '5+' : '0'}</p>
                    <span className="stat-card-label">Most ordered</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Personal Info Tab */}
          {activeTab === 'personal' && (
            <div className="tab-content">
              <div className="section-header">
                <h2>Personal Information</h2>
                <button className="edit-profile-btn">
                  <span>✏️</span> Edit Profile
                </button>
              </div>

              <div className="info-grid">
                <div className="info-item">
                  <div className="info-icon-wrapper">
                    <span className="info-icon">👤</span>
                  </div>
                  <div className="info-content">
                    <label>Full Name</label>
                    <p>{user.name}</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon-wrapper">
                    <span className="info-icon">✉️</span>
                  </div>
                  <div className="info-content">
                    <label>Email Address</label>
                    <p>{user.email}</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon-wrapper">
                    <span className="info-icon">📱</span>
                  </div>
                  <div className="info-content">
                    <label>Phone Number</label>
                    <p>{user.mobileNo}</p>
                  </div>
                </div>

                <div className="info-item full-width">
                  <div className="info-icon-wrapper">
                    <span className="info-icon">📍</span>
                  </div>
                  <div className="info-content">
                    <label>Delivery Address</label>
                    <p>{user.address}</p>
                  </div>
                </div>
              </div>

              <div className="account-details">
                <h3>Account Details</h3>
                <div className="detail-row">
                  <span className="detail-label">Member Since</span>
                  <span className="detail-value">January 2024</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Account Status</span>
                  <span className="detail-value status-active">Active</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Membership Level</span>
                  <span className="detail-value membership-vip">VIP Member</span>
                </div>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="tab-content">
              <div className="section-header">
                <h2>Order History</h2>
                <div className="order-filters">
                  <button className="filter-btn active">All</button>
                  <button className="filter-btn">Pending</button>
                  <button className="filter-btn">Completed</button>
                </div>
              </div>

              {orders.length > 0 ? (
                <div className="orders-list">
                  {orders.map((order, index) => (
                    <div key={index} className="order-item">
                      <div className="order-item-header">
                        <div className="order-info">
                          <h4>Order #{order.id || `ORD-${index + 1001}`}</h4>
                          <p className="order-date">
                            <span className="date-icon">📅</span>
                            {order.date || new Date().toLocaleDateString()}
                          </p>
                        </div>
                        <span className={`order-status ${order.status || 'pending'}`}>
                          {order.status || 'Pending'}
                        </span>
                      </div>

                      <div className="order-items">
                        {order.items && order.items.map((item, itemIndex) => (
                          <div key={itemIndex} className="order-item-row">
                            <div className="item-info">
                              <span className="item-name">{item.name}</span>
                              {item.size && <span className="item-size">• {item.size}</span>}
                            </div>
                            <div className="item-details">
                              <span className="item-quantity">×{item.quantity}</span>
                              <span className="item-price">₹{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="order-footer">
                        <div className="order-payment">
                          <span className="payment-method">
                            {order.paymentMethod === 'upi' ? '📱 UPI' : '💵 COD'}
                          </span>
                        </div>
                        <div className="order-total">
                          <span className="total-label">Total:</span>
                          <span className="total-amount">₹{order.total}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">🛒</div>
                  <h3>No Orders Yet</h3>
                  <p>Start exploring our delicious menu and place your first order!</p>
                  <button className="cta-button" onClick={() => navigate('/menu')}>
                    <span>🍽️</span> Browse Menu
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="tab-content">
              <div className="section-header">
                <h2>Account Settings</h2>
              </div>

              <div className="settings-section">
                <h3>Preferences</h3>
                <div className="settings-list">
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-icon">🔔</span>
                      <div className="setting-text">
                        <h4>Email Notifications</h4>
                        <p>Receive updates about your orders</p>
                      </div>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-icon">📱</span>
                      <div className="setting-text">
                        <h4>SMS Notifications</h4>
                        <p>Get order updates via SMS</p>
                      </div>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-icon">🎁</span>
                      <div className="setting-text">
                        <h4>Promotional Offers</h4>
                        <p>Receive special deals and offers</p>
                      </div>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <h3>Security</h3>
                <div className="security-actions">
                  <button className="security-btn">
                    <span className="security-icon">🔒</span>
                    <div className="security-text">
                      <h4>Change Password</h4>
                      <p>Update your account password</p>
                    </div>
                    <span className="arrow-icon">→</span>
                  </button>

                  <button className="security-btn">
                    <span className="security-icon">🛡️</span>
                    <div className="security-text">
                      <h4>Two-Factor Authentication</h4>
                      <p>Add an extra layer of security</p>
                    </div>
                    <span className="arrow-icon">→</span>
                  </button>
                </div>
              </div>

              <div className="settings-section danger-zone">
                <h3>Danger Zone</h3>
                <button className="danger-btn">
                  <span>⚠️</span> Delete Account
                </button>
              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  )
}

export default Profile
