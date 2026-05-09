import React from 'react'
import Sidebar from './Sidebar'

/**
 * Layout Component
 *
 * Wraps protected pages with the sidebar + main content area.
 * All authenticated pages use this layout.
 */
export default function Layout({ children, title }) {
  return (
    <div className="flex min-h-screen" style={{ background: '#0a0a0f' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        {title && (
          <div className="px-8 py-5" style={{ borderBottom: '1px solid rgba(124, 58, 237, 0.1)' }}>
            <h2 className="text-xl font-semibold text-white">{title}</h2>
          </div>
        )}

        {/* Page content */}
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
