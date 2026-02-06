import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { getRole, getToken } from '../api/authStorage'

function ProtectedRoute({ allowRole, redirectTo }) {
  const token = getToken()
  const role = getRole()

  if (!token) return <Navigate to={redirectTo} replace />
  if (allowRole && role !== allowRole) return <Navigate to={redirectTo} replace />
  return <Outlet />
}

export function AdminProtectedRoute() {
  return <ProtectedRoute allowRole="ADMIN" redirectTo="/admin/login" />
}

export function CustomerProtectedRoute() {
  return <ProtectedRoute allowRole="CUSTOMER" redirectTo="/login" />
}

