import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'

// Pages
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'
import FruitsPage from './pages/FruitsPage'
import OrdersPage from './pages/OrdersPage'

/**
 * Protected Route Component
 *
 * Redirects to /login if user is not authenticated.
 * Optionally checks for ADMIN role.
 */
function ProtectedRoute({ children, adminOnly = false }) {
  const { user, isAdmin } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

/**
 * Main App Component with Routing
 */
function AppRoutes() {
  const { user, isAdmin } = useAuth()

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={
        user ? <Navigate to="/dashboard" replace /> : <LoginPage />
      } />
      <Route path="/register" element={
        user ? <Navigate to="/dashboard" replace /> : <RegisterPage />
      } />

      {/* Dashboard - redirects to role-specific dashboard */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          {isAdmin ? <AdminDashboard /> : <UserDashboard />}
        </ProtectedRoute>
      } />

      {/* Fruits page - accessible to all authenticated users */}
      <Route path="/fruits" element={
        <ProtectedRoute>
          <FruitsPage />
        </ProtectedRoute>
      } />

      {/* Orders page */}
      <Route path="/orders" element={
        <ProtectedRoute>
          <OrdersPage />
        </ProtectedRoute>
      } />

      {/* Default redirect */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
