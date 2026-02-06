import React, { useEffect, useState } from 'react'
import {
  adminCreateCategory,
  adminCreateProduct,
  adminDeleteCategory,
  adminDeleteProduct,
  adminGetCategories,
  adminGetProducts,
  adminUpdateProduct
} from '../../api/adminApi'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: 0,
    stock: 0,
    imageUrl: '',
    tags: '',
    categoryId: '',
    isActive: true
  })

  const [newCat, setNewCat] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const [ps, cs] = await Promise.all([adminGetProducts(), adminGetCategories()])
      setProducts(ps)
      setCategories(cs)
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const reset = () => {
    setEditingId(null)
    setForm({
      name: '',
      description: '',
      price: 0,
      stock: 0,
      imageUrl: '',
      tags: '',
      categoryId: '',
      isActive: true
    })
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      categoryId: form.categoryId ? Number(form.categoryId) : null
    }
    try {
      if (editingId) await adminUpdateProduct(editingId, payload)
      else await adminCreateProduct(payload)
      reset()
      load()
    } catch (e2) {
      alert(e2?.response?.data?.message || 'Save failed')
    }
  }

  const onEdit = (p) => {
    setEditingId(p.id)
    setForm({
      name: p.name || '',
      description: p.description || '',
      price: p.price ?? 0,
      stock: p.stock ?? 0,
      imageUrl: p.imageUrl || '',
      tags: p.tags || '',
      categoryId: p.categoryId || '',
      isActive: !!p.active
    })
  }

  const onDelete = async (id) => {
    if (!confirm('Delete this product?')) return
    try {
      await adminDeleteProduct(id)
      load()
    } catch (e) {
      alert(e?.response?.data?.message || 'Delete failed')
    }
  }

  const onCreateCategory = async (e) => {
    e.preventDefault()
    try {
      await adminCreateCategory({ name: newCat })
      setNewCat('')
      load()
    } catch (e2) {
      alert(e2?.response?.data?.message || 'Category create failed')
    }
  }

  const onDeleteCategory = async (id) => {
    if (!confirm('Delete this category?')) return
    try {
      await adminDeleteCategory(id)
      load()
    } catch (e) {
      alert(e?.response?.data?.message || 'Category delete failed')
    }
  }

  return (

    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="mb-1 fw-bold text-dark">Product Management</h2>
          <p className="ss-muted mb-0">Add, edit, and organize your products</p>
        </div>
      </div>

      {error && <div className="alert alert-danger rounded-3">{error}</div>}
      {loading && <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>}

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="ss-card p-4 h-100">
            <h5 className="mb-4 fw-bold">{editingId ? 'Edit Product' : 'Add New Product'}</h5>
            <form onSubmit={onSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">PRODUCT NAME</label>
                <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Wireless Headphones" />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">DESCRIPTION</label>
                <textarea className="form-control" rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Product details..." />
              </div>

              <div className="row g-2 mb-3">
                <div className="col">
                  <label className="form-label small fw-bold text-secondary">PRICE</label>
                  <input type="number" className="form-control" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
                </div>
                <div className="col">
                  <label className="form-label small fw-bold text-secondary">STOCK</label>
                  <input type="number" className="form-control" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">CATEGORY</label>
                <select className="form-select" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
                  <option value="">Select Category...</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">IMAGE URL</label>
                <input className="form-control" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">TAGS</label>
                <input className="form-control" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="comma, separated" />
              </div>

              <div className="form-check form-switch mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  checked={!!form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  id="prodActive"
                />
                <label className="form-check-label" htmlFor="prodActive">Product Active Status</label>
              </div>

              <div className="d-grid gap-2">
                <button className="btn btn-primary" type="submit">{editingId ? 'Update Product' : 'Create Product'}</button>
                {editingId && <button className="btn btn-light border" type="button" onClick={reset}>Cancel Edit</button>}
              </div>
            </form>

            <hr className="my-4" />

            <h6 className="mb-3 fw-bold">Categories</h6>
            <form className="d-flex gap-2 mb-3" onSubmit={onCreateCategory}>
              <input className="form-control form-control-sm" placeholder="New category..." value={newCat} onChange={(e) => setNewCat(e.target.value)} />
              <button className="btn btn-sm btn-outline-primary" type="submit">Add</button>
            </form>
            <div className="d-flex flex-wrap gap-2">
              {categories.map((c) => (
                <span key={c.id} className="badge bg-light text-dark border d-flex align-items-center gap-1">
                  {c.name}
                  <button className="btn-close" style={{ fontSize: '0.5rem' }} onClick={() => onDeleteCategory(c.id)}></button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="ss-card p-4">
            <h5 className="mb-4 fw-bold">Inventory</h5>
            <div className="table-responsive">
              <table className="table align-middle table-hover">
                <thead className="bg-light">
                  <tr>
                    <th className="small text-uppercase text-secondary border-0">Product</th>
                    <th className="small text-uppercase text-secondary border-0">Price</th>
                    <th className="small text-uppercase text-secondary border-0">Stock</th>
                    <th className="small text-uppercase text-secondary border-0">Status</th>
                    <th className="small text-uppercase text-secondary border-0 text-end">Actions</th>
                  </tr>
                </thead>
                <tbody className="border-top-0">
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <img src={p.imageUrl || `https://picsum.photos/seed/${p.id}/40/40`} className="rounded ms-1 me-3" width="40" height="40" alt="" style={{ objectFit: 'cover' }} onError={(e) => { e.target.onerror = null; e.target.src = `https://picsum.photos/seed/${p.id}/40/40` }} />
                          <div>
                            <div className="fw-bold">{p.name}</div>
                            <small className="text-muted">{p.categoryName || 'Uncategorized'}</small>
                          </div>
                        </div>
                      </td>
                      <td className="fw-bold">₹{p.price.toLocaleString()}</td>
                      <td>
                        <span className={`badge ${p.stock > 10 ? 'bg-success bg-opacity-10 text-success' : 'bg-warning bg-opacity-10 text-warning'}`}>
                          {p.stock} units
                        </span>
                      </td>
                      <td>
                        {p.active ?
                          <span className="badge bg-success bg-opacity-10 text-success">Active</span> :
                          <span className="badge bg-secondary bg-opacity-10 text-secondary">Inactive</span>
                        }
                      </td>
                      <td className="text-end">
                        <div className="btn-group">
                          <button className="btn btn-sm btn-white border" onClick={() => onEdit(p)} title="Edit">✏️</button>
                          <button className="btn btn-sm btn-white border text-danger" onClick={() => onDelete(p.id)} title="Delete">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && !loading && (
                    <tr>
                      <td colSpan="5" className="text-center py-5 text-muted">No products found. Start by adding one!</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

