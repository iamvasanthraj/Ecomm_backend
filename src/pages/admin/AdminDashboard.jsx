import React from 'react'
import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  return (
    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="mb-1 fw-bold text-dark">Admin Dashboard</h2>
          <p className="ss-muted mb-0">Manage your store efficiently</p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <Link to="/admin/products" className="text-decoration-none">
            <div className="ss-card p-4 h-100 text-center hover-card">
              <div className="display-4 text-primary mb-3">
                <i className="bi bi-box-seam"></i> 📦
              </div>
              <h4 className="text-dark fw-bold">Products</h4>
              <p className="ss-muted">Manage inventory, categories, and prices</p>
            </div>
          </Link>
        </div>

        <div className="col-md-4">
          <Link to="/admin/users" className="text-decoration-none">
            <div className="ss-card p-4 h-100 text-center hover-card">
              <div className="display-4 text-primary mb-3">
                <i className="bi bi-people"></i> 👥
              </div>
              <h4 className="text-dark fw-bold">Users</h4>
              <p className="ss-muted">Manage user accounts and roles</p>
            </div>
          </Link>
        </div>

        <div className="col-md-4">
          <Link to="/admin/orders" className="text-decoration-none">
            <div className="ss-card p-4 h-100 text-center hover-card">
              <div className="display-4 text-primary mb-3">
                <i className="bi bi-cart"></i> 🛍️
              </div>
              <h4 className="text-dark fw-bold">Orders</h4>
              <p className="ss-muted">Track and update customer orders</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
