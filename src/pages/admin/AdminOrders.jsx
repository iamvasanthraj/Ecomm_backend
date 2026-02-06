import React, { useEffect, useState } from 'react'
import { adminGetOrders, adminUpdateOrderStatus } from '../../api/adminApi'

const STATUSES = ['PENDING', 'CANCELLED']

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await adminGetOrders()
      setOrders(data)
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const onStatus = async (id, status) => {
    try {
      await adminUpdateOrderStatus(id, status)
      load()
    } catch (e) {
      alert(e?.response?.data?.message || 'Update failed')
    }
  }

  return (
    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="mb-1 fw-bold text-dark">Order Management</h2>
          <p className="ss-muted mb-0">Track and update customer orders</p>
        </div>
      </div>

      {error && <div className="alert alert-danger rounded-3">{error}</div>}

      <div className="ss-card p-4">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h5 className="fw-bold mb-0">Recent Orders</h5>
          <div className="badge bg-light text-dark border">{orders.length} Total</div>
        </div>

        {loading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle table-hover">
              <thead className="bg-light">
                <tr>
                  <th className="small text-uppercase text-secondary border-0">Order ID</th>
                  <th className="small text-uppercase text-secondary border-0">Items</th>
                  <th className="small text-uppercase text-secondary border-0">Total</th>
                  <th className="small text-uppercase text-secondary border-0">Payment</th>
                  <th className="small text-uppercase text-secondary border-0">Status</th>
                </tr>
              </thead>
              <tbody className="border-top-0">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="fw-bold">#{o.id}</td>
                    <td>
                      <ul className="mb-0 list-unstyled small text-muted">
                        {o.items?.map((i) => (
                          <li key={`${o.id}-${i.productId}`}>
                            {i.productName} <span className="text-dark fw-bold">×{i.quantity}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="fw-bold">₹{o.totalAmount.toLocaleString()}</td>
                    <td>
                      <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25">{o.paymentStatus}</span>
                    </td>
                    <td>
                      <select
                        className={`form-select form-select-sm fw-bold border-0 ${o.status === 'CANCELLED' ? 'text-danger bg-danger bg-opacity-10' : 'text-primary bg-primary bg-opacity-10'}`}
                        value={o.status}
                        onChange={(e) => onStatus(o.id, e.target.value)}
                        style={{ width: '140px', cursor: 'pointer' }}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && !loading && (
                  <tr>
                    <td colSpan="5" className="text-center py-5 text-muted">No orders found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

