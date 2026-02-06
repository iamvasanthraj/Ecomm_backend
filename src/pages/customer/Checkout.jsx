import React, { useEffect, useState } from 'react'
import { getCart, placeOrder, payOrder } from '../../api/customerApi'

export default function Checkout() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [placing, setPlacing] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    async function load() {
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
    load()
  }, [])

  const total = items.reduce((sum, i) => sum + (i.lineTotal || 0), 0)

  const onPlace = async () => {
    setPlacing(true)
    setError('')
    try {
      const order = await placeOrder()
      await payOrder(order.id)
      setNotice('Order placed.')
      window.location.href = '/orders'
    } catch (e) {
      setError(e?.response?.data?.message || 'Checkout failed')
    } finally {
      setPlacing(false)
    }
  }

  if (loading) return <p className="text-muted">Loading...</p>

  return (
    <div>
      <h4 className="mb-3">Checkout</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      {notice && <div className="alert alert-success py-2">{notice}</div>}

      {items.length === 0 ? (
        <p className="text-muted">Cart is empty.</p>
      ) : (
        <div className="ss-card p-3">
          <div className="mb-3">
            {items.map((i) => (
              <div key={i.productId} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                <div className="d-flex align-items-center gap-2">
                  <img
                    src={i.imageUrl || `https://picsum.photos/seed/${i.productId}/120/90`}
                    alt={i.productName}
                    width="52"
                    height="40"
                    style={{ objectFit: 'cover', borderRadius: 6 }}
                    onError={(e) => { e.target.onerror = null; e.target.src = `https://picsum.photos/seed/${i.productId}/120/90` }}
                  />
                  <span>{i.productName} × {i.quantity}</span>
                </div>
                <span>₹ {i.lineTotal}</span>
              </div>
            ))}
            <div className="d-flex justify-content-between fw-bold pt-2">
              <span>Total</span>
              <span>₹ {total}</span>
            </div>
          </div>
          <button className="btn btn-success w-100" onClick={onPlace} disabled={placing}>
            {placing ? 'Processing...' : 'Place order'}
          </button>
        </div>
      )}
    </div>
  )
}
