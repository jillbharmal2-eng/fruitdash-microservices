import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Sidebar Component
 *
 * Navigation sidebar shown on all protected pages.
 * Shows different links based on user role (ADMIN vs USER).
 */
export default function Sidebar() {
  const { user, isAdmin, logout } = useAuth()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)

  const navItems = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: '▦',
      show: true,
    },
    {
      path: '/fruits',
      label: isAdmin ? 'Manage Fruits' : 'Browse Fruits',
      icon: '🍎',
      show: true,
    },
    {
      path: '/orders',
      label: isAdmin ? 'All Orders' : 'My Orders',
      icon: '📦',
      show: true,
    },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <aside
      className="flex flex-col h-screen sticky top-0"
      style={{
        width: collapsed ? '72px' : '240px',
        background: 'linear-gradient(180deg, #111118 0%, #0a0a0f 100%)',
        borderRight: '1px solid rgba(124, 58, 237, 0.15)',
        transition: 'width 0.3s ease',
        zIndex: 50,
      }}
    >
      {/* Logo / Brand */}
      <div className="flex items-center gap-3 p-5 mb-2" style={{ borderBottom: '1px solid rgba(124, 58, 237, 0.1)' }}>
        <span className="text-2xl">🍊</span>
        {!collapsed && (
          <div>
            <h1 className="font-bold text-white text-base leading-tight">FruitDash</h1>
            <p className="text-xs" style={{ color: '#7c3aed' }}>Marketplace</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto text-gray-400 hover:text-white text-sm"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* User Info */}
      {!collapsed && (
        <div className="mx-4 mb-4 p-3 rounded-lg" style={{ background: 'rgba(124, 58, 237, 0.08)', border: '1px solid rgba(124, 58, 237, 0.15)' }}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #3b82f6)' }}>
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
              <p className="text-xs truncate" style={{ color: isAdmin ? '#a855f7' : '#60a5fa' }}>
                {isAdmin ? '⚡ Admin' : '👤 User'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 px-3">
        {navItems.filter(item => item.show).map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 no-underline"
            style={{
              background: isActive(item.path)
                ? 'linear-gradient(135deg, rgba(124, 58, 237, 0.25), rgba(59, 130, 246, 0.1))'
                : 'transparent',
              border: isActive(item.path)
                ? '1px solid rgba(124, 58, 237, 0.3)'
                : '1px solid transparent',
              color: isActive(item.path) ? '#a855f7' : '#94a3b8',
              fontWeight: isActive(item.path) ? '600' : '400',
              fontSize: '14px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              if (!isActive(item.path)) {
                e.currentTarget.style.background = 'rgba(124, 58, 237, 0.08)'
                e.currentTarget.style.color = '#e2e8f0'
              }
            }}
            onMouseLeave={e => {
              if (!isActive(item.path)) {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = '#94a3b8'
              }
            }}
          >
            <span className="text-base">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Logout Button */}
      <div className="p-4" style={{ borderTop: '1px solid rgba(124, 58, 237, 0.1)' }}>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg"
          style={{
            background: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            color: '#f87171',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.08)'
          }}
        >
          <span>🚪</span>
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}
