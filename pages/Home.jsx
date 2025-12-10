import ProductList from '../components/ProductList'
import '../styles/Home.css'

export default function Home({ onAddToCart }) {
  const flowers = [
    {
      id: 1,
      name: 'Red Rose Bouquet',
      price: 1999,
      image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTn0aiJETSOr19XEM-z-zYxbZZsUPaL0Ud8HXYBvU3KRN-XAIZ7nSw2jubudgKh9iJd91tIbp0RNKDvuLVe-ZWR__8IH6CAuGhyyS5bOXDrTITSWtCcKlKISg',
      description: 'Beautiful dozen red roses'
    },
    {
      id: 2,
      name: 'Sunflower Bouquet',
      price: 1499,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQunZyny5cp3hEjUBn2_rPBPc0HgwwHrJE0dA&s',
      description: 'Bright and cheerful sunflowers'
    },
    {
      id: 3,
      name: 'Tulip Bouquet',
      price: 1799,
      image: 'https://blacktulipflowers.in/wp-content/uploads/2023/08/01A-1.jpg',
      description: 'Colorful tulip arrangement'
    },
    {
      id: 4,
      name: 'Blossom Cherry Bouquet',
      price: 2199,
      image: 'https://images.stockcake.com/public/6/a/e/6ae45611-f0ab-42f6-ab55-c7961defbfc6_large/cherry-blossom-close-up-stockcake.jpg',
      description: 'Delicate cherry blossoms'
    },
    {
      id: 5,
      name: 'Lotus Harmony Bouquet',
      price: 2499,
      image: 'https://i.etsystatic.com/23545889/r/il/f860a1/3966681369/il_570xN.3966681369_hkc4.jpg',
      description: 'Serene lotus flowers'
    },
    {
      id: 6,
      name: 'Hibiscus Bouquet',
      price: 1899,
      image: 'https://media.istockphoto.com/id/2187591879/photo/cluster-of-pink-hibiscus-flowers-blooming-among-green-leaves-in-sunlight.jpg?s=612x612&w=0&k=20&c=lqlH3YtPmadF6TlTB97aGpmNARSVCuT3dUyvLJ7jVCA=',
      description: 'Tropical hibiscus collection'
    },
    {
      id: 7,
      name: 'Daisy Bouquet',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=300&fit=crop',
      description: 'Fresh daisy bouquet'
    },
    {
      id: 8,
      name: 'Poppy Bouquet',
      price: 2299,
      image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=400&h=300&fit=crop',
      description: 'Vibrant poppy arrangement'
    },
    {
      id: 9,
      name: 'Orchid Bouquet',
      price: 2899,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1yfmNC2ogGqA_3KWiDIfP3pSG_pNnMk3fVg&s',
      description: 'Exotic and sophisticated orchids'
    },
    {
      id: 10,
      name: 'Lavender Bouquet',
      price: 1699,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYjNvHCf0N1mo-KVYSOTOZpQURVqIMA4w2NA&s',
      description: 'Fragrant purple lavender bunch'
    },
    {
      id: 11,
      name: 'Peony Bouquet',
      price: 2599,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZW_n2NM8_bB8zudSlPS194-C-uxXIgaOq7g&s',
      description: 'Full bloomed peonies in pink'
    },
    {
      id: 12,
      name: 'Hydrangea Bouquet',
      price: 1899,
      image: 'https://simplyphoolish.com/cdn/shop/files/the-big-bad-boujee-basket-43241729229120_grande.jpg?v=1700304280',
      description: 'Beautiful blue hydrangeas'
    },
    {
      id: 13,
      name: 'Carnation Bouquet',
      price: 1599,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnWEWYySr0_S_ls2paJnFDyQdh-b1hbYq-Ng&s',
      description: 'Colorful carnation mix'
    },
    {
      id: 14,
      name: 'Lily Bouquet',
      price: 2399,
      image: 'https://www.arenaflowers.co.in/cdn/shop/products/ef1599_1080x.jpg?v=1740394492',
      description: 'Elegant white lilies'
    },
    {
      id: 15,
      name: 'Gerbera Bouquet',
      price: 1799,
      image: 'https://www.woofern.com/public/uploads/all/qz0tAEU5CXBKNYhX2dFVqrgeVEv6kWw1PMQkO3oP.jpg',
      description: 'Cheerful gerbera daisies'
    },
    {
      id: 16,
      name: 'Rose Garden Bouquet',
      price: 2199,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4RMnCb_TvQkaLlpKEjFzoLSAvumDD5Km37w&s',
      description: 'Multicolor premium rose collection'
    }
  ]

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to FlowerShop</h1>
          <p>Discover the Beauty of Fresh, Premium Flowers</p>
        </div>
      </section>
      
      <section className="features">
        <div className="feature-card">
          <span className="feature-icon">🚚</span>
          <h3>Fast Delivery</h3>
          <p>Get your flowers delivered within 24 hours</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">💯</span>
          <h3>Fresh Quality</h3>
          <p>100% fresh flowers guaranteed</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">💰</span>
          <h3>Best Prices</h3>
          <p>Competitive prices for all occasions</p>
        </div>
      </section>

      <ProductList products={flowers} onAddToCart={onAddToCart} showShopButton={false} />
    </div>
  )
}
