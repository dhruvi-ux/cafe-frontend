import { createContext, useState, useContext, useEffect } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cartItems')
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart))
      } catch (error) {
        console.error('Error loading cart:', error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (item) => {
    const existingItem = cartItems.find(
      cartItem => 
        cartItem._id === item._id && 
        JSON.stringify(cartItem.customizations) === JSON.stringify(item.customizations) &&
        cartItem.size === item.size
    )

    if (existingItem) {
      setCartItems(cartItems.map(cartItem =>
        cartItem === existingItem
          ? { ...cartItem, quantity: cartItem.quantity + (item.quantity || 1) }
          : cartItem
      ))
    } else {
      setCartItems([...cartItems, { ...item, quantity: item.quantity || 1 }])
    }
  }

  const removeFromCart = (itemId, customizations, size) => {
    setCartItems(cartItems.filter(item =>
      !(item._id === itemId && 
        JSON.stringify(item.customizations) === JSON.stringify(customizations) &&
        item.size === size)
    ))
  }

  const updateQuantity = (itemId, customizations, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId, customizations, size)
      return
    }
    setCartItems(cartItems.map(item =>
      item._id === itemId && 
      JSON.stringify(item.customizations) === JSON.stringify(customizations) &&
      item.size === size
        ? { ...item, quantity }
        : item
    ))
  }

  const updateCustomizations = (itemId, oldCustomizations, oldSize, newCustomizations, newSize) => {
    setCartItems(cartItems.map(item =>
      item._id === itemId && 
      JSON.stringify(item.customizations) === JSON.stringify(oldCustomizations) &&
      item.size === oldSize
        ? { ...item, customizations: newCustomizations, size: newSize }
        : item
    ))
  }

  const clearCart = () => {
    setCartItems([])
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const itemPrice = item.price * item.quantity
      return total + itemPrice
    }, 0)
  }

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      updateCustomizations,
      clearCart,
      getTotalPrice,
      getTotalItems
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
