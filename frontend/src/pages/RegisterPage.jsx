import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '../services/api'
import { useAuth } from '../context/AuthContext'

/**
 * Register Page
 *
 * Creates a new user account.
 * On success, logs in automatically and redirects to dashboard.
 */
export default function RegisterPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'USER'
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await authApi.register(form)
      const { token, email, name, role } = response.data

      login({ email, name, role }, token)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: 'radial-gradient(ellipse at 80% 50%, rgba(59, 130, 246, 0.07) 0%, #0a0a0f 60%)',
      }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="text-6xl mb-4">🍋</div>
          <h1 className="text-3xl font-bold text-white mb-1">Create Account</h1>
          <p style={{ color: '#64748b', fontSize: '15px' }}>
            Join FruitDash marketplace
          </p>
        </div>

        <div className="glass-card p-8">
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="mb-5 p-3 rounded-lg text-sm" style={{
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.25)',
                color: '#f87171'
              }}>
                ⚠️ {error}
              </div>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2" style={{ color: '#94a3b8' }}>Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="input-dark"
                placeholder="John Doe"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2" style={{ color: '#94a3b8' }}>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="input-dark"
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2" style={{ color: '#94a3b8' }}>Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="input-dark"
                placeholder="At least 6 characters"
                required
                minLength={6}
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2" style={{ color: '#94a3b8' }}>Account Type</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="input-dark"
                style={{ cursor: 'pointer' }}
              >
                <option value="USER">👤 User — Browse and order fruits</option>
                <option value="ADMIN">⚡ Admin — Manage fruits and orders</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-base"
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? '⏳ Creating account...' : '✓ Create Account'}
            </button>
          </form>

          <p className="text-center mt-5 text-sm" style={{ color: '#64748b' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#a855f7', fontWeight: '600', textDecoration: 'none' }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
