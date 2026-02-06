import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../../api/authApi'
import { setAuth } from '../../api/authStorage'

export default function Home() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('customer') // customer | admin
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onCustomerLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = await login({ email, password })
      if (data.role !== 'CUSTOMER') {
        setError('This is not a customer account.')
        return
      }
      setAuth(data)
      navigate('/products')
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const onAdminQuickLogin = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await login({ email: 'admin@gmail.com', password: 'Admin@123' })
      if (data.role !== 'ADMIN') {
        setError('Admin account not found.')
        return
      }
      setAuth(data)
      navigate('/admin')
    } catch (err) {
      setError(err?.response?.data?.message || 'Admin login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="col-md-5">
        <div className="ss-card p-5">
          <div className="text-center mb-4">
            <h1 className="fw-bold text-primary mb-2">Sales Savvy</h1>
            <p className="ss-muted">Experience the future of shopping</p>
          </div>

          <div className="d-flex p-1 bg-light rounded-3 mb-4">
            <button
              type="button"
              className={`flex-grow-1 btn ${mode === 'customer' ? 'btn-white shadow-sm fw-bold' : 'text-muted'}`}
              style={{ borderRadius: '8px', border: 'none', background: mode === 'customer' ? 'white' : 'transparent' }}
              onClick={() => setMode('customer')}
            >
              Customer
            </button>
            <button
              type="button"
              className={`flex-grow-1 btn ${mode === 'admin' ? 'btn-white shadow-sm fw-bold' : 'text-muted'}`}
              style={{ borderRadius: '8px', border: 'none', background: mode === 'admin' ? 'white' : 'transparent' }}
              onClick={() => setMode('admin')}
            >
              Admin
            </button>
          </div>

          {error && <div className="alert alert-danger py-2 rounded-3 small">{error}</div>}

          {mode === 'customer' ? (
            <>
              <form onSubmit={onCustomerLogin}>
                <div className="mb-3">
                  <label className="form-label small fw-bold text-secondary">EMAIL ADDRESS</label>
                  <input className="form-control form-control-lg bg-light border-0" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
                </div>
                <div className="mb-4">
                  <label className="form-label small fw-bold text-secondary">PASSWORD</label>
                  <input type="password" className="form-control form-control-lg bg-light border-0" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                </div>
                <button className="btn btn-primary w-100 btn-lg mb-3" disabled={loading}>
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
              <p className="text-center mb-0 text-muted">
                New to Sales Savvy? <Link to="/register" className="text-primary text-decoration-none fw-bold">Create Account</Link>
              </p>
            </>
          ) : (
            <>
              <div className="text-center py-4">
                <div className="mb-3">
                  <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">Admin Demo Mode</span>
                </div>
                <p className="ss-muted mb-4 small">
                  Access the administrative dashboard to manage products, users, and settings.
                </p>
                <button className="btn btn-dark w-100 btn-lg" onClick={onAdminQuickLogin} disabled={loading}>
                  {loading ? 'Connecting...' : 'Enter Admin Dashboard'}
                </button>
              </div>
            </>
          )}

          <div className="mt-4 pt-3 border-top text-center">
            <Link to="/products" className="text-secondary text-decoration-none small">
              Skip login & Browse Store &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
