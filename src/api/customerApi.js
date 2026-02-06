import api from './axios'
import { getUserId } from './authStorage'

// Helper to get params with userId
const withUser = (params = {}) => ({ ...params, userId: getUserId() })

// cart
export async function getCart() {
  const { data } = await api.get('/api/customer/cart', { params: withUser() })
  return data
}

export async function addToCart({ productId, quantity }) {
  const { data } = await api.post('/api/customer/cart/add', { productId, quantity }, { params: withUser() })
  return data
}

export async function updateCart({ productId, quantity }) {
  const { data } = await api.put('/api/customer/cart/update', { productId, quantity }, { params: withUser() })
  return data
}

export async function removeFromCart(productId) {
  const { data } = await api.delete(`/api/customer/cart/remove/${productId}`, { params: withUser() })
  return data
}

// orders
export async function placeOrder() {
  const { data } = await api.post('/api/customer/orders/place', null, { params: withUser() })
  return data
}

export async function getOrders() {
  const { data } = await api.get('/api/customer/orders', { params: withUser() })
  return data
}

export async function getOrder(id) {
  const { data } = await api.get(`/api/customer/orders/${id}`, { params: withUser() })
  return data
}

// payment
export async function payOrder(orderId) {
  const { data } = await api.post(`/api/customer/payments/pay/${orderId}`, null, { params: withUser() })
  return data
}

