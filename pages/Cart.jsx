import '../styles/Cart.css'

export default function CartPage({ items, onRemove, onUpdateQuantity, onAddToCart }) {
  const total = items.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0)

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        
        {items.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <a href="/" className="continue-shopping">Continue Shopping</a>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p className="item-description">{item.description}</p>
                  </div>
                  <div className="item-price">
                    <span>₹{item.price}</span>
                  </div>
                  <div className="item-quantity">
                    <button onClick={() => onUpdateQuantity(item.id, (item.quantity || 1) - 1)}>-</button>
                    <input 
                      type="number" 
                      min="1" 
                      value={item.quantity || 1}
                      onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
                    />
                    <button onClick={() => onUpdateQuantity(item.id, (item.quantity || 1) + 1)}>+</button>
                  </div>
                  <div className="item-total">
                    <span>₹{item.price * (item.quantity || 1)}</span>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => onRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-item">
                <span>Subtotal:</span>
                <span>₹{total}</span>
              </div>
              <div className="summary-item">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="summary-item">
                <span>Tax:</span>
                <span>₹{Math.round(total * 0.05)}</span>
              </div>
              <div className="summary-total">
                <span>Total:</span>
                <span>₹{total + Math.round(total * 0.05)}</span>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
