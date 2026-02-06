/**
 * API Constants for Sales Savvy Frontend
 * Contains all API endpoints and configuration
 */

export const API_BASE_URL = 'http://localhost:8080';

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
  },

  // Public
  PUBLIC: {
    PRODUCTS: '/api/public/products',
    PRODUCT_BY_ID: (id) => `/api/public/products/${id}`,
    CATEGORIES: '/api/public/categories',
  },

  // Customer
  CUSTOMER: {
    CART: '/api/customer/cart',
    ADD_TO_CART: '/api/customer/cart/add',
    UPDATE_CART: '/api/customer/cart/update',
    REMOVE_FROM_CART: (id) => `/api/customer/cart/${id}`,
    ORDERS: '/api/customer/orders',
    PLACE_ORDER: '/api/customer/orders/place',
    PAYMENT: '/api/customer/payment/mock',
  },

  // Admin
  ADMIN: {
    DASHBOARD: '/api/admin/dashboard',
    USERS: '/api/admin/users',
    USER_BY_ID: (id) => `/api/admin/users/${id}`,
    PRODUCTS: '/api/admin/products',
    PRODUCT_BY_ID: (id) => `/api/admin/products/${id}`,
    CATEGORIES: '/api/admin/categories',
    CATEGORY_BY_ID: (id) => `/api/admin/categories/${id}`,
    ORDERS: '/api/admin/orders',
    ORDER_BY_ID: (id) => `/api/admin/orders/${id}`,
    UPDATE_ORDER_STATUS: (id) => `/api/admin/orders/${id}/status`,
  }
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_INFO: 'userInfo',
  CART_ITEMS: 'cartItems',
};

// User Roles
export const USER_ROLES = {
  ADMIN: 'ROLE_ADMIN',
  CUSTOMER: 'ROLE_CUSTOMER',
};

// Order Status
export const ORDER_STATUS = {
  PENDING: 'PENDING',
  CANCELLED: 'CANCELLED',
};

// Toast Messages
export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  LOGIN_ERROR: 'Invalid email or password',
  REGISTER_SUCCESS: 'Registration successful!',
  REGISTER_ERROR: 'Registration failed. Please try again.',
  CART_ADD_SUCCESS: 'Product added to cart!',
  CART_REMOVE_SUCCESS: 'Product removed from cart!',
  ORDER_PLACE_SUCCESS: 'Order placed successfully!',
  ORDER_PLACE_ERROR: 'Failed to place order. Please try again.',
  PRODUCT_ADD_SUCCESS: 'Product added successfully!',
  PRODUCT_UPDATE_SUCCESS: 'Product updated successfully!',
  PRODUCT_DELETE_SUCCESS: 'Product deleted successfully!',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
};
