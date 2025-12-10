import '../styles/About.css'

export default function About() {
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1>About FlowerShop</h1>
        <p>Your Trusted Flower Delivery Partner Since 2020</p>
      </div>

      <section className="about-content">
        <div className="about-section">
          <h2>Our Story</h2>
          <p>
            FlowerShop was founded with a simple mission: to bring joy and beauty to people's lives 
            through premium, fresh flowers. We started as a small local florist and have grown into 
            a trusted online flower delivery service serving thousands of happy customers.
          </p>
        </div>

        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            We believe that flowers have the power to express emotions that words cannot. Our mission 
            is to provide the freshest, most beautiful flower arrangements for every occasion - from 
            celebrations to expressions of sympathy, and everything in between.
          </p>
        </div>

        <div className="about-section">
          <h2>Why Choose Us?</h2>
          <ul className="features-list">
            <li>✓ 100% Fresh Flowers - Sourced directly from premium growers</li>
            <li>✓ Expert Florists - Our team has over 50 years of combined experience</li>
            <li>✓ Same-Day Delivery - Available in most areas</li>
            <li>✓ Satisfaction Guaranteed - Not happy? We'll make it right</li>
            <li>✓ Competitive Pricing - Best value for premium quality</li>
            <li>✓ Custom Arrangements - Personalize your bouquet</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>🌱 Sustainability</h3>
              <p>We source flowers responsibly and use eco-friendly packaging</p>
            </div>
            <div className="value-card">
              <h3>💚 Customer Care</h3>
              <p>Your satisfaction is our top priority</p>
            </div>
            <div className="value-card">
              <h3>🎨 Creativity</h3>
              <p>Every arrangement is a work of art</p>
            </div>
            <div className="value-card">
              <h3>⭐ Excellence</h3>
              <p>We never compromise on quality</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
