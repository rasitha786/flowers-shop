import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import CartPage from './pages/Cart'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('')
  const [cart, setCart] = useState([])

  const handleLogin = (username) => {
    setIsLoggedIn(true)
    setUserName(username)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserName('')
    setCart([])
  }

  const addToCart = (product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id)
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 0) + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart(prev => prev.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      ))
    }
  }

  return (
    <Router>
      <Header 
        isLoggedIn={isLoggedIn} 
        userName={userName}
        cartCount={cart.length} 
        onLogout={handleLogout}
      />
      <Routes>
        <Route path="/" element={<Home onAddToCart={isLoggedIn ? addToCart : null} />} />
        <Route 
          path="/login" 
          element={isLoggedIn ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} 
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route 
          path="/shop" 
          element={isLoggedIn ? <Home onAddToCart={addToCart} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/cart" 
          element={isLoggedIn ? <CartPage items={cart} onRemove={removeFromCart} onUpdateQuantity={updateQuantity} onAddToCart={addToCart} /> : <Navigate to="/login" />} 
        />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
