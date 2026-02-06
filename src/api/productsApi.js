import api from './axios'

export async function getProducts() {
  const { data } = await api.get('/api/products')
  return data
}

export async function getProduct(id) {
  const { data } = await api.get(`/api/products/${id}`)
  return data
}

export async function searchProducts(query) {
  const { data } = await api.get('/api/products/search', { params: { query } })
  return data
}

