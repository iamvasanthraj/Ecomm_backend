import React, { useEffect, useState } from 'react'
import { getOrders, payOrder } from '../../api/customerApi'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getOrders()
      setOrders(data)
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const onPay = async (orderId) => {
    try {
      await payOrder(orderId)
      setNotice('Payment done.')
      setTimeout(() => setNotice(''), 1200)
      load()
    } catch (e) {
      setError(e?.response?.data?.message || 'Payment failed')
    }
  }

  return (
    <div>
      <h4 className="mb-3">My orders</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      {notice && <div className="alert alert-success py-2">{notice}</div>}
      {loading && <p className="text-muted">Loading...</p>}
      {!loading && orders.length === 0 && <p className="text-muted">No orders yet.</p>}

      <div className="accordion">
        {orders.map((o, idx) => (
          <div className="accordion-item" key={o.id}>
            <h2 className="accordion-header">
              <button
                className={`accordion-button ${idx === 0 ? '' : 'collapsed'}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#o${o.id}`}
              >
                <div className="w-100 d-flex flex-column flex-md-row justify-content-between">
                  <span>Order #{o.id}</span>
                  <span>₹ {o.totalAmount}</span>
                  <span>{o.status} / {o.paymentStatus}</span>
                </div>
              </button>
            </h2>
            <div id={`o${o.id}`} className={`accordion-collapse collapse ${idx === 0 ? 'show' : ''}`}>
              <div className="accordion-body">
                <div className="d-flex justify-content-between mb-2">
                  <small className="text-muted">
                    Placed: {o.createdAt ? new Date(o.createdAt).toLocaleString() : '-'}
                  </small>
                  <small className="text-muted">Items: {o.items?.length || 0}</small>
                </div>

                <div className="table-responsive">
                  <table className="table table-sm align-middle">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th style={{ width: 80 }}>Qty</th>
                        <th style={{ width: 120 }}>Price</th>
                        <th style={{ width: 120 }}>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {o.items?.map((i) => (
                        <tr key={`${o.id}-${i.productId}`}>
                          <td>{i.productName}</td>
                          <td>{i.quantity}</td>
                          <td>₹ {i.price}</td>
                          <td>₹ {i.price * i.quantity}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <th colSpan={3} className="text-end">Order total</th>
                        <th>₹ {o.totalAmount}</th>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {o.paymentStatus !== 'PAID' && (
                  <button className="btn btn-sm btn-success" onClick={() => onPay(o.id)}>Pay</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
