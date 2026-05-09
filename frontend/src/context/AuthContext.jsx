import React, { createContext, useContext, useState, useEffect } from 'react'

/**
 * Auth Context
 *
 * Provides global authentication state to all components.
 * Stores the JWT token and user info in localStorage so login persists
 * across page refreshes.
 *
 * Usage:
 *   const { user, token, login, logout } = useAuth()
 */
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // Initialize state from localStorage (so login persists on refresh)
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('fruitdash_user')
    return stored ? JSON.parse(stored) : null
  })

  const [token, setToken] = useState(() => {
    return localStorage.getItem('fruitdash_token') || null
  })

  /**
   * Save login data to state and localStorage
   * Called after successful login or register
   *
   * @param {Object} userData - { email, name, role }
   * @param {string} jwtToken - the JWT token string
   */
  const login = (userData, jwtToken) => {
    setUser(userData)
    setToken(jwtToken)
    localStorage.setItem('fruitdash_user', JSON.stringify(userData))
    localStorage.setItem('fruitdash_token', jwtToken)
  }

  /**
   * Clear login data
   * Called when user logs out
   */
  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('fruitdash_user')
    localStorage.removeItem('fruitdash_token')
  }

  // Check if the current user is an admin
  const isAdmin = user?.role === 'ADMIN'

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook for easy access to auth context
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}
