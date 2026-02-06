import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCart, removeFromCart, updateCart } from '../../api/customerApi'

export default function Cart() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getCart()
      setItems(data)
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to load cart')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const total = items.reduce((sum, i) => sum + (i.lineTotal || 0), 0)

  const onQtyChange = async (productId, quantity) => {
    try {
      const data = await updateCart({ productId, quantity: Number(quantity) })
      setItems(data)
    } catch (e) {
      setError(e?.response?.data?.message || 'Update failed')
    }
  }

  const onRemove = async (productId) => {
    try {
      const data = await removeFromCart(productId)
      setItems(data)
      setNotice('Removed from cart')
      setTimeout(() => setNotice(''), 1200)
    } catch (e) {
      setError(e?.response?.data?.message || 'Remove failed')
    }
  }

  return (
    <div>
      <h4 className="mb-3">Cart</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      {notice && <div className="alert alert-success py-2">{notice}</div>}
      {loading && <p className="text-muted">Loading...</p>}

      {!loading && items.length === 0 && (
        <p className="text-muted">Cart is empty. <Link to="/products">Browse products</Link>.</p>
      )}

      {items.length > 0 && (
        <div className="ss-card p-3">
          <div className="table-responsive">
            <table className="table table-sm align-middle mb-0">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i.productId}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={i.imageUrl || `https://picsum.photos/seed/${i.productId}/120/90`}
                          alt={i.productName}
                          width="52"
                          height="40"
                          style={{ objectFit: 'cover', borderRadius: 6 }}
                          onError={(e) => { e.target.onerror = null; e.target.src = `https://picsum.photos/seed/${i.productId}/120/90` }}
                        />
                        <span>{i.productName}</span>
                      </div>
                    </td>
                    <td>₹ {i.price}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        max={i.stock}
                        className="form-control form-control-sm w-75"
                        value={i.quantity}
                        onChange={(e) => onQtyChange(i.productId, e.target.value)}
                      />
                    </td>
                    <td>₹ {i.lineTotal}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => onRemove(i.productId)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
            <strong>Total: ₹ {total}</strong>
            <button className="btn btn-success" onClick={() => navigate('/checkout')}>Checkout</button>
          </div>
        </div>
      )}
    </div>
  )
}
