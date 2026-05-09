import React, { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { inventoryApi, orderApi } from '../services/api'

/**
 * Admin Dashboard
 *
 * Shows statistics: total fruits, total orders, total revenue, low stock alerts.
 */
export default function AdminDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalFruits: 0,
    totalOrders: 0,
    totalRevenue: 0,
    lowStock: 0,
  })
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadStats() {
      try {
        const [fruitsRes, ordersRes] = await Promise.all([
          inventoryApi.getAll(),
          orderApi.getAllOrders(),
        ])

        const fruits = fruitsRes.data
        const orders = ordersRes.data

        setStats({
          totalFruits: fruits.length,
          totalOrders: orders.length,
          totalRevenue: orders.reduce((sum, o) => sum + o.totalPrice, 0),
          lowStock: fruits.filter(f => f.quantity < 10).length,
        })

        // Show the 5 most recent orders
        setRecentOrders(orders.slice(-5).reverse())
      } catch (err) {
        console.error('Failed to load stats:', err)
      } finally {
        setLoading(false)
      }
    }
    loadStats()
  }, [])

  const StatCard = ({ label, value, icon, color, sub }) => (
    <div className="glass-card p-6" style={{ borderColor: `${color}25` }}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm font-medium" style={{ color: '#64748b' }}>{label}</p>
          <p className="text-3xl font-bold text-white mt-1">{value}</p>
          {sub && <p className="text-xs mt-1" style={{ color: '#475569' }}>{sub}</p>}
        </div>
        <div className="text-2xl p-2 rounded-lg" style={{ background: `${color}15` }}>
          {icon}
        </div>
      </div>
      <div className="h-1 rounded-full" style={{ background: `${color}20` }}>
        <div className="h-1 rounded-full" style={{ width: '60%', background: color }} />
      </div>
    </div>
  )

  return (
    <Layout title="Admin Dashboard">
      {/* Welcome */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">
          Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'}, {user?.name}! ⚡
        </h2>
        <p style={{ color: '#64748b', marginTop: '4px' }}>Here's your marketplace overview</p>
      </div>

      {/* Stats Grid */}
      {loading ? (
        <div className="text-center py-10" style={{ color: '#64748b' }}>Loading stats...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            <StatCard
              label="Total Fruits"
              value={stats.totalFruits}
              icon="🍎"
              color="#a855f7"
              sub="In inventory"
            />
            <StatCard
              label="Total Orders"
              value={stats.totalOrders}
              icon="📦"
              color="#3b82f6"
              sub="All time"
            />
            <StatCard
              label="Total Revenue"
              value={`₹${stats.totalRevenue.toFixed(2)}`}
              icon="💰"
              color="#10b981"
              sub="From all orders"
            />
            <StatCard
              label="Low Stock"
              value={stats.lowStock}
              icon="⚠️"
              color="#f59e0b"
              sub="Fruits below 10 units"
            />
          </div>

          {/* Recent Orders Table */}
          <div className="glass-card p-6">
            <h3 className="text-base font-semibold text-white mb-4">Recent Orders</h3>
            {recentOrders.length === 0 ? (
              <p style={{ color: '#475569', fontSize: '14px' }}>No orders yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(124,58,237,0.15)' }}>
                      {['Order ID', 'Customer', 'Fruit', 'Qty', 'Total', 'Date'].map(h => (
                        <th key={h} className="text-left py-2 px-3 font-medium" style={{ color: '#64748b' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map(order => (
                      <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <td className="py-3 px-3" style={{ color: '#a855f7', fontFamily: 'monospace' }}>#{order.id}</td>
                        <td className="py-3 px-3 text-white">{order.customerId}</td>
                        <td className="py-3 px-3" style={{ color: '#94a3b8' }}>{order.fruitName}</td>
                        <td className="py-3 px-3" style={{ color: '#94a3b8' }}>{order.quantity}</td>
                        <td className="py-3 px-3" style={{ color: '#10b981', fontWeight: 600 }}>₹{order.totalPrice.toFixed(2)}</td>
                        <td className="py-3 px-3" style={{ color: '#475569', fontSize: '12px' }}>
                          {new Date(order.orderDate).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </Layout>
  )
}
