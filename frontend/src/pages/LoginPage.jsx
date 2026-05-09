import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '../services/api'
import { useAuth } from '../context/AuthContext'

/**
 * Login Page
 *
 * Public page. Sends credentials to auth-service via API gateway.
 * On success, saves token and user info, then redirects to dashboard.
 */
export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [form, setForm] = useState({ email: '', password: '' })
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
      const response = await authApi.login(form)
      const { token, email, name, role } = response.data

      // Save to context + localStorage
      login({ email, name, role }, token)

      // Redirect to dashboard
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data || 'Login failed. Check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: 'radial-gradient(ellipse at 20% 50%, rgba(124, 58, 237, 0.08) 0%, #0a0a0f 60%)',
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'fixed', top: '-20%', right: '-10%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.06) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="text-6xl mb-4">🍊</div>
          <h1 className="text-3xl font-bold text-white mb-1">
            Welcome back
          </h1>
          <p style={{ color: '#64748b', fontSize: '15px' }}>
            Sign in to your FruitDash account
          </p>
        </div>

        {/* Card */}
        <div className="glass-card p-8">
          <form onSubmit={handleSubmit}>
            {/* Error message */}
            {error && (
              <div className="mb-5 p-3 rounded-lg text-sm" style={{
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.25)',
                color: '#f87171'
              }}>
                ⚠️ {error}
              </div>
            )}

            {/* Email */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2" style={{ color: '#94a3b8' }}>
                Email Address
              </label>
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

            {/* Password */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2" style={{ color: '#94a3b8' }}>
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="input-dark"
                placeholder="••••••••"
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 text-base"
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? '⏳ Signing in...' : '→ Sign In'}
            </button>
          </form>

          {/* Register link */}
          <p className="text-center mt-5 text-sm" style={{ color: '#64748b' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#a855f7', fontWeight: '600', textDecoration: 'none' }}>
              Create one
            </Link>
          </p>
        </div>

        {/* Demo credentials hint */}
        <div className="mt-4 p-4 rounded-lg text-xs" style={{
          background: 'rgba(59, 130, 246, 0.06)',
          border: '1px solid rgba(59, 130, 246, 0.15)',
          color: '#64748b'
        }}>
          <p className="font-medium mb-1" style={{ color: '#60a5fa' }}>💡 Quick Start</p>
          <p>Register first, then login. Use <code style={{ color: '#a78bfa' }}>role: ADMIN</code> during registration for admin access.</p>
        </div>
      </div>
    </div>
  )
}
