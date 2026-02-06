import api from './axios'

// users
export async function adminGetUsers() {
  const { data } = await api.get('/api/admin/users')
  return data
}
export async function adminCreateUser(payload) {
  const { data } = await api.post('/api/admin/users', payload)
  return data
}
export async function adminUpdateUser(id, payload) {
  const { data } = await api.put(`/api/admin/users/${id}`, payload)
  return data
}
export async function adminDeleteUser(id) {
  await api.delete(`/api/admin/users/${id}`)
}

// categories
export async function adminGetCategories() {
  const { data } = await api.get('/api/admin/categories')
  return data
}
export async function adminCreateCategory(payload) {
  const { data } = await api.post('/api/admin/categories', payload)
  return data
}
export async function adminUpdateCategory(id, payload) {
  const { data } = await api.put(`/api/admin/categories/${id}`, payload)
  return data
}
export async function adminDeleteCategory(id) {
  await api.delete(`/api/admin/categories/${id}`)
}

// products
export async function adminGetProducts() {
  const { data } = await api.get('/api/admin/products')
  return data
}
export async function adminCreateProduct(payload) {
  const { data } = await api.post('/api/admin/products', payload)
  return data
}
export async function adminUpdateProduct(id, payload) {
  const { data } = await api.put(`/api/admin/products/${id}`, payload)
  return data
}
export async function adminDeleteProduct(id) {
  await api.delete(`/api/admin/products/${id}`)
}

// orders
export async function adminGetOrders() {
  const { data } = await api.get('/api/admin/orders')
  return data
}
export async function adminUpdateOrderStatus(id, status) {
  const { data } = await api.put(`/api/admin/orders/${id}/status`, { status })
  return data
}

