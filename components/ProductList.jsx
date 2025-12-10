import ProductCard from './ProductCard'
import './ProductList.css'

export default function ProductList({ products, onAddToCart }) {
  return (
    <div className="product-list-container">
      <h2>Our Premium Flower Collection</h2>
      <p className="collection-subtitle">Choose from our carefully selected arrangements</p>
      <div className="product-list">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  )
}
