import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/Login.css'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }
    
    if (!email.includes('@')) {
      setError('Please enter a valid email')
      return
    }
    
    // Simulate login (in real app, this would call an API)
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    
    // Success
    setError('')
    const username = email.split('@')[0]
    onLogin(username)
    navigate('/shop')
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>🌸 Welcome to FlowerShop</h1>
        <p>Login to purchase beautiful flowers</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <button type="submit" className="login-btn">Login</button>
        </form>
        
        <div className="login-footer">
          <p>Demo Credentials:</p>
          <p>Email: demo@flower.com</p>
          <p>Password: demo123</p>
        </div>
      </div>
    </div>
  )
}
