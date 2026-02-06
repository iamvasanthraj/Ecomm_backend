import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { clearAuth, getName, getRole, getToken } from '../api/authStorage'

export default function Navbar() {
  const navigate = useNavigate()
  const token = getToken()
  const role = getRole()
  const name = getName()
  const [open, setOpen] = useState(false)

  const logout = () => {
    clearAuth()
    navigate('/')
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top border-bottom" style={{ boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary d-flex align-items-center gap-2" to="/">
          <span>Sales Savvy</span>
        </Link>
        <button className="navbar-toggler border-0" type="button" onClick={() => setOpen(!open)}>
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 fw-medium">
            <li className="nav-item">
              <Link className="nav-link px-3" to="/products">Products</Link>
            </li>

            {token && role === 'CUSTOMER' && (
              <>
                <li className="nav-item">
                  <Link className="nav-link px-3" to="/cart">Cart</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link px-3" to="/orders">Orders</Link>
                </li>
              </>
            )}

            {token && role === 'ADMIN' && (
              <li className="nav-item">
                <Link className="nav-link px-3" to="/admin">Dashboard</Link>
              </li>
            )}
          </ul>

          <ul className="navbar-nav ms-auto align-items-center gap-2">
            {!token && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Sign In</Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-primary btn-sm px-3 rounded-pill" to="/register">Register</Link>
                </li>
              </>
            )}

            {token && (
              <li className="nav-item d-flex align-items-center gap-3">
                <div className="d-flex flex-column text-end lh-1 d-none d-lg-block">
                  <span className="small fw-bold text-dark">
                    {role === 'CUSTOMER' ? (name || 'Customer') : 'Administrator'}
                  </span>
                  <span className="small text-muted" style={{ fontSize: '0.7rem' }}>
                    {role === 'CUSTOMER' ? 'Member' : 'Management'}
                  </span>
                </div>
                <button className="btn btn-outline-danger btn-sm rounded-pill px-3" onClick={logout}>Sign Out</button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

