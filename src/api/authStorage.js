export const AUTH_TOKEN_KEY = 'ss_token'
export const AUTH_ROLE_KEY = 'ss_role'
export const AUTH_NAME_KEY = 'ss_name'

export const AUTH_USER_ID_KEY = 'ss_user_id'

export function getToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY)
}

export function getRole() {
  return localStorage.getItem(AUTH_ROLE_KEY)
}

export function getName() {
  return localStorage.getItem(AUTH_NAME_KEY)
}

export function getUserId() {
  return localStorage.getItem(AUTH_USER_ID_KEY)
}

export function setAuth({ token, role, name, userId }) {
  localStorage.setItem(AUTH_TOKEN_KEY, token)
  localStorage.setItem(AUTH_ROLE_KEY, role)
  if (name) localStorage.setItem(AUTH_NAME_KEY, name)
  if (userId) localStorage.setItem(AUTH_USER_ID_KEY, userId)
}

export function clearAuth() {
  localStorage.removeItem(AUTH_TOKEN_KEY)
  localStorage.removeItem(AUTH_ROLE_KEY)
  localStorage.removeItem(AUTH_NAME_KEY)
  localStorage.removeItem(AUTH_USER_ID_KEY)
}

