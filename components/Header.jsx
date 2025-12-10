import { Link, useNavigate } from 'react-router-dom'
import './Header.css'

export default function Header({ isLoggedIn, userName, cartCount, onLogout }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>🌸 FlowerShop</h1>
        </Link>
        
        <nav className="nav-menu">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          {isLoggedIn && <Link to="/shop" className="nav-link">Shop</Link>}
        </nav>

        <div className="header-right">
          {isLoggedIn ? (
            <>
              <span className="user-greeting">Welcome, {userName}! 👋</span>
              <Link to="/cart" className="cart-link">
                🛒 Cart ({cartCount})
              </Link>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="login-btn">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
