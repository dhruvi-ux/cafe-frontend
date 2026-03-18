import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Cart.css'

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, updateCustomizations } = useCart()
  const [expandedItemId, setExpandedItemId] = useState(null)
  const [itemCustomizations, setItemCustomizations] = useState({})
  const [itemSizes, setItemSizes] = useState({})

  const sizes = ['Small', 'Medium', 'Large']
  const coffeeCustomizations = [
    'Extra shot',
    'Oat milk',
    'Almond milk',
    'Extra sugar',
    'Less ice',
    'Vanilla syrup',
    'Caramel syrup',
    'Honey'
  ]

  const isCoffeeItem = (item) => {
    const coffeeCategories = ['coffee', 'coldCoffee']
    return coffeeCategories.includes(item.category)
  }

  const toggleCustomization = (itemId, custom) => {
    setItemCustomizations(prev => {
      const current = prev[itemId] || []
      return {
        ...prev,
        [itemId]: current.includes(custom)
          ? current.filter(c => c !== custom)
          : [...current, custom]
      }
    })
  }

  const handleSaveCustomizations = (item) => {
    const customizations = itemCustomizations[item._id] || []
    const size = itemSizes[item._id] || item.size || 'Medium'
    
    // Update the existing item with new customizations and size
    updateCustomizations(item._id, item.customizations || [], item.size || 'Medium', customizations, size)
    
    setExpandedItemId(null)
    setItemCustomizations({})
    setItemSizes({})
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>🛒 Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some delicious items to get started!</p>
            <Link to="/menu" className="btn btn-primary">Continue Shopping</Link>
          </div>
        ) : (
          <div className="cart-content">
            {/* Cart Items Section */}
            <div className="cart-items-section">
              <h2>Order Items</h2>
              <div className="cart-items">
                {cartItems.map((item, index) => (
                  <div key={index}>
                    <div className="cart-item">
                      <div className="item-image">
                        {item.image ? (
                          <img src={item.image} alt={item.name} />
                        ) : (
                          <div className="no-image">📷</div>
                        )}
                      </div>

                      <div className="item-details">
                        <h3>{item.name}</h3>
                        <p className="item-description">{item.desc || item.description}</p>

                        <div className="item-specs">
                          {item.size && (
                            <div className="item-size">
                              <span className="label">Size:</span>
                              <span className="value">{item.size}</span>
                            </div>
                          )}

                          {item.customizations && item.customizations.length > 0 && (
                            <div className="item-customizations">
                              <span className="label">Customizations:</span>
                              <div className="customizations-list">
                                {item.customizations.map((custom, idx) => (
                                  <span key={idx} className="custom-tag">{custom}</span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="item-price">₹{item.price}</div>
                      </div>

                      <div className="item-actions">
                        <div className="quantity-selector">
                          <button 
                            className="qty-btn"
                            onClick={() => updateQuantity(item._id, item.customizations || [], item.size || '', item.quantity - 1)}
                          >
                            −
                          </button>
                          <span className="qty-display">{item.quantity}</span>
                          <button 
                            className="qty-btn"
                            onClick={() => updateQuantity(item._id, item.customizations || [], item.size || '', item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>

                        <div className="item-total">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </div>

                        <button 
                          className="remove-btn"
                          onClick={() => removeFromCart(item._id, item.customizations || [], item.size || '')}
                          title="Remove item"
                        >
                          ❌
                        </button>
                      </div>
                    </div>

                    {/* Customization Section for Coffee Items */}
                    {isCoffeeItem(item) && (
                      <div className="item-customization-section">
                        <div className="customization-header">
                          <h4>☕ Customize Your Drink</h4>
                          <button 
                            className="toggle-btn"
                            onClick={() => setExpandedItemId(expandedItemId === item._id ? null : item._id)}
                          >
                            {expandedItemId === item._id ? '−' : '+'}
                          </button>
                        </div>

                        {/* Show current customizations */}
                        {!expandedItemId && (
                          <div className="current-customizations">
                            <span className="current-label">Current:</span>
                            <div className="current-tags">
                              {item.size && (
                                <span className="current-tag size-tag">{item.size}</span>
                              )}
                              {item.customizations && item.customizations.map((custom, idx) => (
                                <span key={idx} className="current-tag">{custom}</span>
                              ))}
                            </div>
                          </div>
                        )}

                        {expandedItemId === item._id && (
                          <div className="customization-options">
                            {/* Size Selection */}
                            <div className="size-selection">
                              <label className="size-label">Select Size:</label>
                              <div className="size-buttons">
                                {sizes.map(size => (
                                  <button
                                    key={size}
                                    className={`size-btn ${(itemSizes[item._id] || item.size || 'Medium') === size ? 'active' : ''}`}
                                    onClick={() => setItemSizes(prev => ({ ...prev, [item._id]: size }))}
                                  >
                                    {size}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Customizations */}
                            <div className="customizations-selection">
                              <label className="customizations-label">Add Customizations:</label>
                              <div className="custom-buttons">
                                {coffeeCustomizations.map(custom => (
                                  <button
                                    key={custom}
                                    className={`custom-btn ${(itemCustomizations[item._id] || []).includes(custom) ? 'active' : ''}`}
                                    onClick={() => toggleCustomization(item._id, custom)}
                                  >
                                    {custom}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Preview of selected customizations and size */}
                            {((itemSizes[item._id] && itemSizes[item._id] !== item.size) || (itemCustomizations[item._id] || []).length > 0) && (
                              <div className="customization-preview">
                                <span className="preview-label">Selected:</span>
                                <div className="preview-tags">
                                  {itemSizes[item._id] && itemSizes[item._id] !== item.size && (
                                    <span className="preview-tag size-tag">{itemSizes[item._id]}</span>
                                  )}
                                  {(itemCustomizations[item._id] || []).map((custom, idx) => (
                                    <span key={idx} className="preview-tag">{custom}</span>
                                  ))}
                                </div>
                              </div>
                            )}

                            <button 
                              className="save-custom-btn"
                              onClick={() => handleSaveCustomizations(item)}
                            >
                              Save Customizations
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="cart-summary-mobile">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>₹{getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax (5%):</span>
                  <span>₹{(getTotalPrice() * 0.05).toFixed(2)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>₹{(getTotalPrice() * 1.05).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="order-summary-sidebar">
              <h2>Order Summary</h2>
              
              <div className="summary-details">
                <div className="summary-item">
                  <span>Subtotal:</span>
                  <span>₹{getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="summary-item">
                  <span>Tax (5%):</span>
                  <span>₹{(getTotalPrice() * 0.05).toFixed(2)}</span>
                </div>
                <div className="summary-item total">
                  <span>Total Amount:</span>
                  <span>₹{(getTotalPrice() * 1.05).toFixed(2)}</span>
                </div>
              </div>

              <div className="action-buttons">
                <Link to="/checkout" className="btn btn-primary btn-large">
                  Proceed to Checkout
                </Link>
                <Link to="/menu" className="btn btn-secondary btn-large">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart
