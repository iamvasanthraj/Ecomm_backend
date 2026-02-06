import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../../api/authApi'
import { setAuth } from '../../api/authStorage'

export default function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = await register({ name, email, password })
      setAuth(data)
      navigate('/products')
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="col-md-5">
        <div className="ss-card p-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-primary">Create Account</h2>
            <p className="ss-muted">Join Sales Savvy today</p>
          </div>

          {error && <div className="alert alert-danger py-2 rounded-3 small">{error}</div>}

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">FULL NAME</label>
              <input className="form-control form-control-lg bg-light border-0" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">EMAIL ADDRESS</label>
              <input className="form-control form-control-lg bg-light border-0" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-bold text-secondary">PASSWORD</label>
              <input type="password" className="form-control form-control-lg bg-light border-0" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a strong password" />
            </div>

            <button className="btn btn-primary w-100 btn-lg mb-3" disabled={loading}>
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          <p className="text-center mb-0 text-muted">
            Already have an account? <Link to="/login" className="text-primary text-decoration-none fw-bold">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
