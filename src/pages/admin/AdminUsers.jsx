import React, { useEffect, useState } from 'react'
import { adminCreateUser, adminDeleteUser, adminGetUsers, adminUpdateUser } from '../../api/adminApi'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'CUSTOMER',
    isActive: true
  })

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await adminGetUsers()
      setUsers(data)
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const reset = () => {
    setEditingId(null)
    setForm({ name: '', email: '', password: '', role: 'CUSTOMER', isActive: true })
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await adminUpdateUser(editingId, {
          name: form.name,
          email: form.email,
          role: form.role,
          isActive: form.isActive
        })
      } else {
        await adminCreateUser(form)
      }
      reset()
      load()
    } catch (e2) {
      alert(e2?.response?.data?.message || 'Save failed')
    }
  }

  const onEdit = (u) => {
    setEditingId(u.id)
    setForm({
      name: u.name,
      email: u.email,
      password: '',
      role: u.role,
      isActive: u.active
    })
  }

  const onDeactivate = async (id) => {
    if (!confirm('Deactivate this user?')) return
    try {
      await adminDeleteUser(id)
      load()
    } catch (e) {
      alert(e?.response?.data?.message || 'Failed')
    }
  }

  return (

    <div className="container py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="mb-1 fw-bold text-dark">User Management</h2>
          <p className="ss-muted mb-0">Control user access and roles</p>
        </div>
      </div>

      {error && <div className="alert alert-danger rounded-3">{error}</div>}

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="ss-card p-4 h-100">
            <h5 className="mb-4 fw-bold">{editingId ? 'Edit User' : 'Add New User'}</h5>
            <form onSubmit={onSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">FULL NAME</label>
                <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">EMAIL ADDRESS</label>
                <input className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@example.com" />
              </div>

              {!editingId && (
                <div className="mb-3">
                  <label className="form-label small fw-bold text-secondary">PASSWORD</label>
                  <input type="password" className="form-control" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Temporary password" />
                </div>
              )}

              <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">ROLE</label>
                <select className="form-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                  <option value="CUSTOMER">CUSTOMER</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>

              <div className="form-check form-switch mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  checked={!!form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  id="activeChk"
                />
                <label className="form-check-label" htmlFor="activeChk">
                  User Active Status
                </label>
              </div>

              <div className="d-grid gap-2">
                <button className="btn btn-primary" type="submit">{editingId ? 'Update User' : 'Create User'}</button>
                {editingId && <button className="btn btn-light border" type="button" onClick={reset}>Cancel Edit</button>}
              </div>
            </form>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="ss-card p-4">
            <h5 className="mb-4 fw-bold">User Directory</h5>
            {loading ? (
              <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle table-hover">
                  <thead className="bg-light">
                    <tr>
                      <th className="small text-uppercase text-secondary border-0">User</th>
                      <th className="small text-uppercase text-secondary border-0">Role</th>
                      <th className="small text-uppercase text-secondary border-0">Status</th>
                      <th className="small text-uppercase text-secondary border-0 text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="border-top-0">
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="bg-light rounded-circle d-flex align-items-center justify-content-center text-primary fw-bold me-3" style={{ width: 40, height: 40 }}>
                              {u.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="fw-bold">{u.name}</div>
                              <small className="text-muted">{u.email}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${u.role === 'ADMIN' ? 'bg-dark' : 'bg-primary'} bg-opacity-75`}>{u.role}</span>
                        </td>
                        <td>
                          {u.active ?
                            <span className="badge bg-success bg-opacity-10 text-success">Active</span> :
                            <span className="badge bg-secondary bg-opacity-10 text-secondary">Inactive</span>
                          }
                        </td>
                        <td className="text-end">
                          <div className="btn-group">
                            <button className="btn btn-sm btn-white border" onClick={() => onEdit(u)} title="Edit">✏️</button>
                            <button className="btn btn-sm btn-white border text-danger" onClick={() => onDeactivate(u.id)} title="Deactivate">🚫</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

