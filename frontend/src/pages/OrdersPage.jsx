import React, { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { orderApi } from '../services/api'

/**
 * Orders Page
 *
 * ADMIN: Sees all orders from all customers
 * USER:  Sees only their own orders
 */
export default function OrdersPage() {
  const { isAdmin } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadOrders()
  }, [])

  async function loadOrders() {
    try {
      const res = isAdmin
        ? await orderApi.getAllOrders()
        : await orderApi.getMyOrders()
      setOrders(res.data.reverse())  // newest first
    } catch (err) {
      setError('Failed to load orders.')
    } finally {
      setLoading(false)
    }
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0)

  return (
    <Layout title={isAdmin ? 'All Orders' : 'My Orders'}>
      {error && (
        <div className="mb-4 p-3 rounded-lg text-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#f87171' }}>
          ⚠️ {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div className="glass-card p-5">
          <p className="text-sm" style={{ color: '#64748b' }}>Total Orders</p>
          <p className="text-3xl font-bold text-white">{orders.length}</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-sm" style={{ color: '#64748b' }}>{isAdmin ? 'Total Revenue' : 'Total Spent'}</p>
          <p className="text-3xl font-bold" style={{ color: '#10b981' }}>₹{totalRevenue.toFixed(2)}</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-sm" style={{ color: '#64748b' }}>Avg Order Value</p>
          <p className="text-3xl font-bold text-white">
            {orders.length > 0 ? `₹${(totalRevenue / orders.length).toFixed(2)}` : '—'}
          </p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="glass-card p-6">
        <h3 className="text-base font-semibold text-white mb-5">
          {isAdmin ? 'All Customer Orders' : 'Your Order History'}
        </h3>

        {loading ? (
          <div className="text-center py-10" style={{ color: '#64748b' }}>Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-5xl mb-3">📭</p>
            <p style={{ color: '#64748b' }}>No orders yet.</p>
            {!isAdmin && (
              <p className="text-sm mt-2" style={{ color: '#475569' }}>
                Visit the <a href="/fruits" style={{ color: '#a855f7' }}>Fruits page</a> to place your first order.
              </p>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(124,58,237,0.15)' }}>
                  {['#', 'Fruit', 'Qty', 'Total', ...(isAdmin ? ['Customer'] : []), 'Date'].map(h => (
                    <th key={h} className="text-left py-3 px-3 font-medium" style={{ color: '#64748b' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((order, i) => (
                  <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(124,58,237,0.04)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td className="py-3 px-3" style={{ color: '#475569', fontFamily: 'monospace', fontSize: '12px' }}>
                      #{order.id}
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-white font-medium">{order.fruitName}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded-full text-xs"
                        style={{ background: 'rgba(124,58,237,0.1)', color: '#a855f7', border: '1px solid rgba(124,58,237,0.2)' }}>
                        x{order.quantity}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-semibold" style={{ color: '#10b981' }}>
                      ₹{order.totalPrice.toFixed(2)}
                    </td>
                    {isAdmin && (
                      <td className="py-3 px-3" style={{ color: '#94a3b8', fontSize: '12px' }}>
                        {order.customerId}
                      </td>
                    )}
                    <td className="py-3 px-3" style={{ color: '#475569', fontSize: '12px' }}>
                      {new Date(order.orderDate).toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  )
}
