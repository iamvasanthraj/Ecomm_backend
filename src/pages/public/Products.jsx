import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts, searchProducts } from '../../api/productsApi'
import { addToCart } from '../../api/customerApi'
import { getRole, getToken } from '../../api/authStorage'

export default function Products() {
  const [items, setItems] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const isCustomer = getToken() && getRole() === 'CUSTOMER'

  async function load() {
    setLoading(true)
    setError('')
    try {
      const data = await getProducts()
      setItems(data)
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const onSearch = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = query ? await searchProducts(query) : await getProducts()
      setItems(data)
    } catch (e2) {
      setError(e2?.response?.data?.message || 'Search failed')
    } finally {
      setLoading(false)
    }
  }

  const onAdd = async (productId) => {
    try {
      await addToCart({ productId, quantity: 1 })
      setNotice('Added to cart')
      setTimeout(() => setNotice(''), 1200)
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to add to cart')
    }
  }

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 p-3 bg-white rounded-3 shadow-sm border">
        <h2 className="mb-0 fw-bold text-primary">Discover Products</h2>
        <form className="d-flex gap-2" onSubmit={onSearch}>
          <input
            className="form-control"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ minWidth: 260 }}
          />
          <button className="btn btn-primary px-4" type="submit">Search</button>
        </form>
      </div>

      {error && <div className="alert alert-danger rounded-3">{error}</div>}
      {notice && <div className="toast-container position-fixed bottom-0 end-0 p-3">
        <div className="toast show align-items-center text-white bg-success border-0" role="alert" aria-live="assertive" aria-atomic="true">
          <div className="d-flex">
            <div className="toast-body">{notice}</div>
            <button type="button" className="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close" onClick={() => setNotice('')}></button>
          </div>
        </div>
      </div>}

      {loading && <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>}
      {!loading && items.length === 0 && <div className="text-center py-5 text-muted">No products found matching your criteria.</div>}

      <div className="row g-4">
        {items.map((p) => {
          const imgSrc = p.imageUrl || `https://picsum.photos/seed/${p.id}/400/300`
          return (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={p.id}>
              <div className="ss-card h-100 d-flex flex-column">
                <div className="position-relative">
                  <img
                    src={imgSrc}
                    className="card-img-top"
                    alt={p.name}
                    style={{ height: 220, objectFit: 'cover' }}
                    onError={(e) => { e.target.onerror = null; e.target.src = `https://picsum.photos/seed/${p.id}/400/300` }}
                  />
                  {p.stock < 5 && p.stock > 0 && <span className="position-absolute top-0 end-0 m-2 badge bg-warning text-dark shadow-sm">Low Stock</span>}
                  {p.stock === 0 && <span className="position-absolute top-0 end-0 m-2 badge bg-danger shadow-sm">Out of Stock</span>}
                </div>

                <div className="p-4 d-flex flex-column flex-grow-1">
                  {p.categoryName && <small className="text-uppercase fw-bold text-secondary mb-1" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>{p.categoryName}</small>}
                  <h5 className="mb-2 fw-bold text-dark">{p.name}</h5>
                  <p className="ss-muted small mb-3 flex-grow-1" style={{ minHeight: 40 }}>{p.description?.slice(0, 60)}{p.description?.length > 60 ? '...' : ''}</p>

                  <div className="d-flex align-items-center justify-content-between mt-3 pt-3 border-top">
                    <span className="ss-price fs-5">₹{p.price.toLocaleString()}</span>
                    <div className="d-flex gap-2">
                      <Link className="btn btn-sm p-0 rounded-0 border-0 text-primary text-decoration-none" to={`/products/${p.id}`}>View</Link>
                      {isCustomer ? (
                        <button className="btn btn-primary btn-sm" onClick={() => onAdd(p.id)} disabled={p.stock === 0}>
                          {p.stock === 0 ? 'Sold Out' : 'Add to Cart'}
                        </button>
                      ) : (
                        <Link className="btn btn-outline-primary btn-sm" to="/login">Login</Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
