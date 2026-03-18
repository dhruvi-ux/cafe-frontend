import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Checkout.css'

function Checkout() {
  const navigate = useNavigate()
  const { cartItems, getTotalPrice, clearCart } = useCart()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobileNo: '',
    address: '',
    paymentMethod: 'cod'
  })

  const [errors, setErrors] = useState({})
  const [showUpiQr, setShowUpiQr] = useState(false)
  const [upiPaymentConfirmed, setUpiPaymentConfirmed] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      navigate('/register')
      return
    }

    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    setFormData({
      name: parsedUser.name,
      email: parsedUser.email,
      mobileNo: parsedUser.mobileNo,
      address: parsedUser.address,
      paymentMethod: 'cod'
    })
    setLoading(false)
  }, [navigate])

  const calculateTotal = () => {
    return getTotalPrice()
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }

    // Show/hide UPI QR code based on payment method
    if (name === 'paymentMethod') {
      setShowUpiQr(value === 'upi')
      setUpiPaymentConfirmed(false)
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    if (!formData.mobileNo.trim()) {
      newErrors.mobileNo = 'Mobile number is required'
    } else if (!/^\d{10}$/.test(formData.mobileNo)) {
      newErrors.mobileNo = 'Mobile number must be 10 digits'
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    // If UPI is selected, require payment confirmation
    if (formData.paymentMethod === 'upi' && !upiPaymentConfirmed) {
      alert('Please confirm your UPI payment before placing the order')
      return
    }

    try {
      const orderData = {
        user: {
          name: formData.name,
          email: formData.email,
          mobileNo: formData.mobileNo,
          address: formData.address
        },
        items: cartItems,
        total: calculateTotal(),
        paymentMethod: formData.paymentMethod,
        status: 'pending',
        date: new Date().toLocaleDateString(),
        id: `ORD-${Date.now()}`
      }

      // Save order to localStorage
      const existingOrders = localStorage.getItem('orders')
      const orders = existingOrders ? JSON.parse(existingOrders) : []
      orders.push(orderData)
      localStorage.setItem('orders', JSON.stringify(orders))

      // Clear cart after successful order
      clearCart()

      setOrderPlaced(true)

      // Redirect to success page after 2 seconds
      setTimeout(() => {
        navigate('/profile')
      }, 2000)
    } catch (error) {
      console.error('Error placing order:', error)
    }
  }

  if (loading) {
    return <div className="checkout-loading">Loading...</div>
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <div className="empty-content">
          <h2>Your cart is empty</h2>
          <p>Add items to your cart before checkout</p>
          <button className="btn-primary" onClick={() => navigate('/menu')}>
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  if (orderPlaced) {
    return (
      <div className="checkout-success">
        <div className="success-content">
          <div className="success-icon">✓</div>
          <h2>Order Placed Successfully!</h2>
          <p>Your order has been confirmed. Redirecting to your profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-container">
      {/* Header */}
      <section className="checkout-header">
        <div className="header-image-overlay"></div>
        <div className="header-wrapper">
          <h1>Checkout</h1>
          <p>Review your order and complete payment</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="checkout-main">
        <div className="main-wrapper">
          {/* Order Summary */}
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="items-list">
              {cartItems.map((item, index) => (
                <div key={index} className="item-row">
                  <div className="item-image-wrapper">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="item-image" />
                    ) : (
                      <div className="item-no-image">📷</div>
                    )}
                  </div>
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p className="item-desc">{item.desc || item.description}</p>
                    <div className="item-specs">
                      {item.size && (
                        <span className="item-size-badge">📏 {item.size}</span>
                      )}
                      {item.customizations && item.customizations.length > 0 && (
                        <div className="item-customizations">
                          {item.customizations.map((custom, idx) => (
                            <span key={idx} className="custom-badge">✨ {custom}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="item-price-section">
                    <span className="item-qty">×{item.quantity}</span>
                    <span className="item-price">₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-footer">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{calculateTotal()}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Charges</span>
                <span>₹0</span>
              </div>
              <div className="summary-row total">
                <span>Total Amount</span>
                <span>₹{calculateTotal()}</span>
              </div>
            </div>
          </div>

          {/* Delivery Form */}
          <div className="delivery-form">
            <h2>Delivery Details</h2>
            <form onSubmit={handlePlaceOrder}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Mobile Number</label>
                <input
                  type="tel"
                  name="mobileNo"
                  value={formData.mobileNo}
                  onChange={handleInputChange}
                  placeholder="Enter 10-digit mobile number"
                  className={errors.mobileNo ? 'error' : ''}
                />
                {errors.mobileNo && <span className="error-msg">{errors.mobileNo}</span>}
              </div>

              <div className="form-group">
                <label>Delivery Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your delivery address"
                  rows="3"
                  className={errors.address ? 'error' : ''}
                ></textarea>
                {errors.address && <span className="error-msg">{errors.address}</span>}
              </div>

              <div className="payment-section">
                <h3>Payment Method</h3>
                <div className="payment-options">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                    />
                    <span className="option-label">
                      <span className="option-title">💵 Cash on Delivery</span>
                      <span className="option-desc">Pay when you receive your order</span>
                    </span>
                  </label>

                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={handleInputChange}
                    />
                    <span className="option-label">
                      <span className="option-title">📱 UPI Payment</span>
                      <span className="option-desc">Pay instantly using UPI apps (GPay, PhonePe, Paytm)</span>
                    </span>
                  </label>
                </div>

                {/* UPI QR Code Section */}
                {showUpiQr && (
                  <div className="upi-payment-section">
                    <div className="upi-header">
                      <h4>Scan QR Code to Pay</h4>
                      <p>Use any UPI app to scan and pay ₹{calculateTotal()}</p>
                    </div>
                    
                    <div className="upi-qr-container">
                      <div className="qr-code-wrapper">
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=beanbloom@upi&pn=Bean%26Bloom%20Cafe&am=${calculateTotal()}&cu=INR`}
                          alt="UPI QR Code"
                          className="qr-code"
                        />
                        <div className="qr-label">Bean & Bloom Cafe</div>
                      </div>
                      
                      <div className="upi-details">
                        <div className="upi-info">
                          <span className="info-label">UPI ID:</span>
                          <span className="info-value">beanbloom@upi</span>
                        </div>
                        <div className="upi-info">
                          <span className="info-label">Amount:</span>
                          <span className="info-value amount">₹{calculateTotal()}</span>
                        </div>
                        <div className="upi-apps">
                          <span className="apps-label">Supported Apps:</span>
                          <div className="app-icons">
                            <span className="app-icon">📱 GPay</span>
                            <span className="app-icon">📱 PhonePe</span>
                            <span className="app-icon">📱 Paytm</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="payment-confirmation">
                      <label className="confirmation-checkbox">
                        <input
                          type="checkbox"
                          checked={upiPaymentConfirmed}
                          onChange={(e) => setUpiPaymentConfirmed(e.target.checked)}
                        />
                        <span>I have completed the UPI payment</span>
                      </label>
                      {!upiPaymentConfirmed && (
                        <p className="confirmation-note">
                          ⚠️ Please confirm payment before placing order
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <button type="submit" className="btn-checkout">
                Place Order - ₹{calculateTotal()}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Checkout
