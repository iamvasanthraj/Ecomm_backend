import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../../api/authApi'
import { setAuth } from '../../api/authStorage'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = await login({ email, password })
      if (data.role !== 'ADMIN') {
        setError('Not an admin account.')
        return
      }
      setAuth(data)
      navigate('/admin')
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="ss-card p-4">
          <h4 className="mb-3">Admin</h4>
          {error && <div className="alert alert-danger py-2">{error}</div>}
          <form onSubmit={onSubmit}>
            <label className="form-label">Email</label>
            <input className="form-control mb-2" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label className="form-label">Password</label>
            <input type="password" className="form-control mb-3" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className="btn btn-dark w-100" disabled={loading}>
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
