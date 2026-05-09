import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { inventoryApi, orderApi } from '../services/api'

/**
 * User Dashboard
 *
 * Shows the user's personal stats and quick actions.
 */
export default function UserDashboard() {
  const { user } = useAuth()
  const [myOrders, setMyOrders] = useState([])
  const [fruitsCount, setFruitsCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [ordersRes, fruitsRes] = await Promise.all([
          orderApi.getMyOrders(),
          inventoryApi.getAll(),
        ])
        setMyOrders(ordersRes.data)
        setFruitsCount(fruitsRes.data.length)
      } catch (err) {
        console.error('Failed to load dashboard:', err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const totalSpent = myOrders.reduce((sum, o) => sum + o.totalPrice, 0)

  return (
    <Layout title="My Dashboard">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">
          Hey, {user?.name}! 👋
        </h2>
        <p style={{ color: '#64748b', marginTop: '4px' }}>What are you craving today?</p>
      </div>

      {loading ? (
        <div className="text-center py-10" style={{ color: '#64748b' }}>Loading...</div>
      ) : (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {[
              { label: 'My Orders', value: myOrders.length, icon: '📦', color: '#a855f7' },
              { label: 'Total Spent', value: `₹${totalSpent.toFixed(2)}`, icon: '💳', color: '#3b82f6' },
              { label: 'Fruits Available', value: fruitsCount, icon: '🍎', color: '#10b981' },
            ].map((stat) => (
              <div key={stat.label} className="glass-card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm" style={{ color: '#64748b' }}>{stat.label}</p>
                    <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                  </div>
                  <span className="text-3xl">{stat.icon}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <Link to="/fruits" style={{ textDecoration: 'none' }}>
              <div className="glass-card p-6 cursor-pointer group" style={{ borderColor: 'rgba(124,58,237,0.2)', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(124,58,237,0.5)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(124,58,237,0.2)'}
              >
                <div className="text-4xl mb-3">🍓</div>
                <h3 className="text-lg font-semibold text-white mb-1">Browse Fruits</h3>
                <p style={{ color: '#64748b', fontSize: '14px' }}>Explore our fresh fruit catalog and place orders.</p>
                <p className="mt-3 text-sm font-medium" style={{ color: '#a855f7' }}>Shop now →</p>
              </div>
            </Link>

            <Link to="/orders" style={{ textDecoration: 'none' }}>
              <div className="glass-card p-6 cursor-pointer" style={{ borderColor: 'rgba(59,130,246,0.2)', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(59,130,246,0.2)'}
              >
                <div className="text-4xl mb-3">📋</div>
                <h3 className="text-lg font-semibold text-white mb-1">My Orders</h3>
                <p style={{ color: '#64748b', fontSize: '14px' }}>View your order history and track purchases.</p>
                <p className="mt-3 text-sm font-medium" style={{ color: '#60a5fa' }}>View orders →</p>
              </div>
            </Link>
          </div>

          {/* Recent Orders */}
          {myOrders.length > 0 && (
            <div className="glass-card p-6">
              <h3 className="text-base font-semibold text-white mb-4">Recent Orders</h3>
              <div className="space-y-3">
                {myOrders.slice(-3).reverse().map(order => (
                  <div key={order.id} className="flex items-center justify-between p-3 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div>
                      <p className="text-sm font-medium text-white">{order.fruitName}</p>
                      <p className="text-xs" style={{ color: '#475569' }}>Qty: {order.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold" style={{ color: '#10b981' }}>₹{order.totalPrice.toFixed(2)}</p>
                      <p className="text-xs" style={{ color: '#475569' }}>{new Date(order.orderDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </Layout>
  )
}
