import './ProductCard.css'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate()

  const handleAddToCart = () => {
    if (!onAddToCart) {
      // User is not logged in, redirect to login
      navigate('/login')
    } else {
      // User is logged in, add to cart
      onAddToCart(product)
      // Give React a moment to process the cart update, then navigate to checkout
      setTimeout(() => navigate('/buy'), 80)
    }
  }

  const handleCartClick = () => {
    if (!onAddToCart) {
      navigate('/login')
    } else {
      navigate('/cart')
    }
  }

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <h3>{product.name}</h3>
      <p className="description">{product.description}</p>
      <div className="product-footer">
        <span className="price">₹{product.price}</span>
        <div className="button-group">
          <button
            className="add-btn"
            onClick={handleAddToCart}
            title={!onAddToCart ? 'Please login to add items to cart' : 'Buy now'}
          >
            Buy
          </button>

          <button
            className="cart-btn"
            onClick={handleCartClick}
            title={!onAddToCart ? 'Please login to view cart' : 'View cart'}
          >
            Cart
          </button>
        </div>
      </div>
    </div>
  )
}
