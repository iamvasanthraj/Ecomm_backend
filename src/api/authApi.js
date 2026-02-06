import api from './axios'

export async function register({ name, email, password }) {
  // Use the admin user creation endpoint which is now public
  const { data } = await api.post('/api/admin/users', {
    name,
    email,
    password,
    role: 'CUSTOMER'
  })

  return {
    token: 'mock-token',
    role: data.role,
    name: data.name,
    userId: data.id // Return the real ID from the created user
  }
}

export async function login({ email, password }) {
  // Login now actually fetches the user from the backend "Admin Users" public endpoint
  // This ensures we get the correct ID and Role.
  // Note: Password validation is skipped as per "remove security" requirement.

  try {
    const { data } = await api.get('/api/admin/users/search', { params: { email } })
    return {
      token: 'mock-token',
      role: data.role,
      name: data.name,
      userId: data.id
    }
  } catch (error) {
    if (error.response && error.response.status === 404) {
      throw new Error('User not found')
    }
    throw error
  }
}
