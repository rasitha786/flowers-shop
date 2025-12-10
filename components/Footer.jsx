import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>FlowerShop</h3>
          <p>Your trusted online flower delivery service since 2020</p>
          <div className="social-links">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook" aria-label="Facebook">
              <img className="social-icon" src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="Facebook" />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram" aria-label="Instagram">
              <img className="social-icon" src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter" aria-label="Twitter">
              <img className="social-icon" src="https://upload.wikimedia.org/wikipedia/commons/4/4f/Twitter-logo.svg" alt="Twitter" />
            </a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" title="WhatsApp" aria-label="WhatsApp">
              <img className="social-icon" src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/shop">Shop</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>📍 123 Flower Street, Garden City</p>
          <p>📞 +91 98765-43210</p>
          <p>📧 hello@flowershop.com</p>
          <p>⏰ Mon-Fri: 9AM-6PM IST</p>
        </div>

        <div className="footer-section">
          <h4>Payment & Delivery</h4>
          <p>✅ Secure Payments</p>
          <p>✅ Same Day Delivery</p>
          <p>✅ 100% Fresh Flowers</p>
          <p>✅ Money Back Guarantee</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} FlowerShop. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <span>•</span>
          <a href="#terms">Terms & Conditions</a>
          <span>•</span>
          <a href="#returns">Return Policy</a>
        </div>
      </div>
    </footer>
  )
}
