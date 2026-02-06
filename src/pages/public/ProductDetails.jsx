import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProduct } from '../../api/productsApi'
import { addToCart } from '../../api/customerApi'
import { getRole, getToken } from '../../api/authStorage'

export default function ProductDetails() {
  const { id } = useParams()
  const [p, setP] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const isCustomer = getToken() && getRole() === 'CUSTOMER'

  useEffect(() => {
    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await getProduct(id)
        setP(data)
      } catch (e) {
        setError(e?.response?.data?.message || 'Failed to load product')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const onAdd = async () => {
    try {
      await addToCart({ productId: Number(id), quantity: 1 })
      alert('Added to cart')
    } catch (e) {
      alert(e?.response?.data?.message || 'Failed to add to cart')
    }
  }

  if (loading) return <p className="text-muted">Loading...</p>
  if (error) return <div className="alert alert-danger">{error}</div>
  if (!p) return null

  const imgSrc = p.imageUrl || `https://picsum.photos/seed/${p.id}/400/300`

  return (
    <div className="row g-3">
      <div className="col-md-6">
        <img
          src={imgSrc}
          className="img-fluid rounded"
          alt={p.name}
          onError={(e) => { e.target.onerror = null; e.target.src = `https://picsum.photos/seed/${p.id}/400/300` }}
        />
      </div>
      <div className="col-md-6">
        {p.categoryName && <small className="text-muted">{p.categoryName}</small>}
        <h4 className="mt-1 mb-2">{p.name}</h4>
        <p className="ss-price fs-5 mb-2">₹ {p.price}</p>
        <p className="ss-muted mb-2">{p.description || '—'}</p>
        <p className="small text-muted">Stock: {p.stock}</p>
        <div className="d-flex gap-2 mt-3">
          <Link className="btn btn-outline-secondary" to="/products">Back</Link>
          {isCustomer ? (
            <button className="btn btn-primary" onClick={onAdd}>Add to cart</button>
          ) : (
            <Link className="btn btn-primary" to="/login">Login to buy</Link>
          )}
        </div>
      </div>
    </div>
  )
}
